'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { createIntersectionObserver } from '@/lib/performance';

interface LazyComponentProps {
  componentName: string;
  fallback?: React.ReactNode;
  threshold?: number;
  rootMargin?: string;
  mobileOptimized?: boolean;
  critical?: boolean;
}

// Component cache to avoid re-importing
const componentCache = new Map<string, React.ComponentType<unknown>>();

const loadComponent = async (componentName: string, mobileOptimized: boolean): Promise<React.ComponentType<unknown>> => {
  if (componentCache.has(componentName)) {
    return componentCache.get(componentName)!;
  }

  try {
    // Dynamic import with mobile optimization
    const componentModule = await import(`@/components/${mobileOptimized ? 'mobile' : 'global'}/${componentName}`);
    const Component = componentModule.default || componentModule[componentName];
    
    if (Component) {
      componentCache.set(componentName, Component);
      return Component;
    }
    
    throw new Error(`Component ${componentName} not found`);
  } catch (error) {
    console.error(`Failed to load component ${componentName}:`, error);
    // Return a fallback component
    const FallbackComponent = () => <div>Component failed to load</div>;
    FallbackComponent.displayName = 'FallbackComponent';
    return FallbackComponent;
  }
};

export const LazyComponent: React.FC<LazyComponentProps> = ({
  componentName,
  fallback = <div className="animate-pulse bg-gray-200 h-32 rounded" />,
  threshold = 0.1,
  rootMargin = '50px',
  mobileOptimized = true,
  critical = false
}) => {
  const [Component, setComponent] = useState<React.ComponentType<unknown> | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // If critical, load immediately
    if (critical) {
      setIsVisible(true);
      loadComponent(componentName, mobileOptimized).then(setComponent);
      return;
    }

    // Create intersection observer for lazy loading
    const observer = createIntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer?.disconnect();
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    if (observer) {
      observer.observe(document.body);
    }

    return () => observer?.disconnect();
  }, [componentName, threshold, rootMargin, critical, mobileOptimized]);

  useEffect(() => {
    if (isVisible && !Component && !isLoading) {
      setIsLoading(true);

      // Use requestIdleCallback for non-critical components
      if (critical) {
        loadComponent(componentName, mobileOptimized).then(setComponent);
      } else {
        if ('requestIdleCallback' in window) {
          window.requestIdleCallback(() => {
            loadComponent(componentName, mobileOptimized).then(setComponent);
          }, { timeout: 2000 });
        } else {
          // Fallback for browsers without requestIdleCallback
          setTimeout(() => {
            loadComponent(componentName, mobileOptimized).then(setComponent);
          }, 100);
        }
      }
    }
  }, [isVisible, Component, isLoading, componentName, mobileOptimized, critical]);

  // Show fallback while loading
  if (!Component) {
    return <>{fallback}</>;
  }

  // Render component with error boundary
  return (
    <Suspense fallback={fallback}>
      <ErrorBoundary>
        <Component />
      </ErrorBoundary>
    </Suspense>
  );
};

// Error boundary for lazy components
class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('LazyComponent error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <div>Something went wrong loading this component.</div>;
    }

    return this.props.children;
  }
}

// Mobile-optimized component wrapper
export const MobileOptimizedComponent: React.FC<LazyComponentProps> = (props) => {
  return (
    <LazyComponent
      {...props}
      mobileOptimized={true}
      threshold={0.05} // Lower threshold for mobile
      rootMargin="100px" // Larger root margin for mobile
    />
  );
};

// Critical component wrapper for above-the-fold content
export const CriticalComponent: React.FC<LazyComponentProps> = (props) => {
  return (
    <LazyComponent
      {...props}
      critical={true}
      mobileOptimized={true}
      threshold={0}
      rootMargin="0px"
    />
  );
};

// Export default
export default LazyComponent;
