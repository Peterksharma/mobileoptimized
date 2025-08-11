'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import { preloadResource, prefetchResource } from '@/lib/performance';

interface LazyComponentProps {
  component: React.LazyExoticComponent<React.ComponentType<unknown>>;
  fallback?: React.ReactNode;
  preloadThreshold?: number;
  preloadUrls?: string[];
  className?: string;
}

const LazyComponent: React.FC<LazyComponentProps> = ({
  component: Component,
  fallback = <div>Loading...</div>,
  preloadThreshold = 0.5,
  preloadUrls = [],
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            
            // Preload critical resources when component becomes visible
            preloadUrls.forEach(url => {
              if (url.endsWith('.css')) {
                preloadResource(url, 'style');
              } else if (url.endsWith('.js')) {
                preloadResource(url, 'script');
              } else if (url.endsWith('.png') || url.endsWith('.jpg') || url.endsWith('.webp')) {
                preloadResource(url, 'image');
              } else {
                prefetchResource(url);
              }
            });
          }
        });
      },
      {
        threshold: preloadThreshold,
        rootMargin: '50px'
      }
    );

    observer.observe(containerRef.current);

    return () => observer.disconnect();
  }, [preloadThreshold, preloadUrls]);

  useEffect(() => {
    if (isVisible) {
      // Simulate loading delay for better UX
      const timer = setTimeout(() => {
        setIsLoaded(true);
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [isVisible]);

  if (!isVisible) {
    return (
      <div ref={containerRef} className={`lazy-placeholder ${className}`}>
        {fallback}
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className={`lazy-loading ${className}`}>
        {fallback}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`lazy-loaded ${className}`}>
      <Suspense fallback={fallback}>
        <Component />
      </Suspense>
    </div>
  );
};

export default LazyComponent;
