// Performance monitoring utilities

// Type for gtag function
declare global {
  interface Window {
    gtag: (command: string, action: string, params?: Record<string, unknown>) => void;
  }
}

export const measurePerformance = (metric: string, value: number, label?: string) => {
  if (typeof window === 'undefined') return;

  // Log to console
  console.log(`Performance: ${metric} = ${value}${label ? ` (${label})` : ''}`);

  // Send to analytics if available
  if (window.gtag) {
    window.gtag('event', 'performance_measure', {
      event_category: 'Performance',
      event_label: label || metric,
      value: Math.round(value),
      custom_parameter: metric
    });
  }

  // Store in localStorage for tracking
  try {
    const stored = localStorage.getItem('performance_metrics') || '{}';
    const metrics = JSON.parse(stored);
    metrics[metric] = {
      value,
      label,
      timestamp: Date.now()
    };
    localStorage.setItem('performance_metrics', JSON.stringify(metrics));
  } catch (error) {
    console.warn('Failed to store performance metric:', error);
  }
};

// Intersection Observer for lazy loading
export const createIntersectionObserver = (
  callback: IntersectionObserverCallback,
  options?: IntersectionObserverInit
): IntersectionObserver | null => {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    return null;
  }

  try {
    return new IntersectionObserver(callback, options);
  } catch (error) {
    console.warn('Failed to create IntersectionObserver:', error);
    return null;
  }
};

// Debounce function for performance
export const debounce = <T extends (...args: unknown[]) => void>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle function for performance
export const throttle = <T extends (...args: Parameters<T>) => void>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean = false;
  
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

// Preload critical resources
export const preloadResource = (url: string, as: string, type?: string) => {
  if (typeof window === 'undefined') return;

  const link = document.createElement('link');
  link.rel = 'preload';
  link.href = url;
  link.as = as;
  if (type) link.type = type;
  
  document.head.appendChild(link);
};

// Prefetch non-critical resources
export const prefetchResource = (url: string) => {
  if (typeof window === 'undefined') return;

  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = url;
  
  document.head.appendChild(link);
};

// Optimize images with intersection observer
export const lazyLoadImage = (imgRef: HTMLImageElement, src: string) => {
  if (typeof window === 'undefined' || !imgRef) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && imgRef) {
        imgRef.src = src;
        imgRef.classList.remove('lazy');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '50px' });
  
  observer.observe(imgRef);
  
  return () => observer.disconnect();
};

// Reduce JavaScript execution time with requestIdleCallback
export const scheduleIdleTask = (task: () => void, timeout?: number) => {
  if (typeof window === 'undefined') return;

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(task, { timeout });
  } else {
    // Fallback for browsers without requestIdleCallback
    setTimeout(task, timeout || 1000);
  }
};

// Batch DOM updates for better performance
export const batchDOMUpdates = (updates: (() => void)[]) => {
  if (typeof window === 'undefined') return;

  if ('requestAnimationFrame' in window) {
    requestAnimationFrame(() => {
      updates.forEach(update => update());
    });
  } else {
    // Fallback for older browsers
    updates.forEach(update => update());
  }
};

// Optimize scroll events
export const optimizeScroll = (callback: (event: Event) => void, throttleMs: number = 16) => {
  if (typeof window === 'undefined') return;

  let ticking = false;
  
  const throttledCallback = throttle(callback, throttleMs);
  
  const handleScroll = (event: Event) => {
    if (!ticking) {
      requestAnimationFrame(() => {
        throttledCallback(event);
        ticking = false;
      });
      ticking = true;
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  
  return () => window.removeEventListener('scroll', handleScroll);
};

// Preload critical API endpoints
export const preloadAPI = (endpoint: string) => {
  if (typeof window === 'undefined') return;

  // Preconnect to the API domain
  const url = new URL(endpoint, window.location.origin);
  const link = document.createElement('link');
  link.rel = 'preconnect';
  link.href = url.origin;
  document.head.appendChild(link);

  // Prefetch the endpoint
  prefetchResource(endpoint);
};

// Warm up service worker cache
export const warmCache = async (urls: string[]) => {
  if (typeof window === 'undefined' || !('caches' in window)) return;

  try {
    const cache = await caches.open('mobile-optimized-v2');
    await Promise.all(
      urls.map(url => 
        cache.add(url).catch(error => 
          console.warn(`Failed to cache ${url}:`, error)
        )
      )
    );
  } catch (error) {
    console.warn('Failed to warm cache:', error);
  }
};

// Optimize font loading
export const optimizeFonts = () => {
  if (typeof window === 'undefined') return;

  // Add font-display: swap to all font-face rules
  const style = document.createElement('style');
  style.textContent = `
    @font-face {
      font-display: swap;
    }
  `;
  document.head.appendChild(style);

  // Preload critical fonts
  const fonts = [
    'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&display=swap',
    'https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;500&display=swap'
  ];

  fonts.forEach(font => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.href = font;
    link.as = 'style';
    document.head.appendChild(link);
  });
};

// Reduce layout thrashing
export const batchReads = (reads: (() => void)[]) => {
  if (typeof window === 'undefined') return;

  // Batch all reads together to reduce layout thrashing
  reads.forEach(read => read());
};

// Optimize critical rendering path
export const optimizeCriticalPath = () => {
  if (typeof window === 'undefined') return;

  // Inline critical CSS
  const criticalCSS = `
    body { margin: 0; font-family: system-ui, -apple-system, sans-serif; }
    .antialiased { -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
    .pt-16 { padding-top: 4rem; }
    .md\\:pt-20 { padding-top: 5rem; }
    .min-h-screen { min-height: 100vh; }
  `;

  const style = document.createElement('style');
  style.textContent = criticalCSS;
  document.head.appendChild(style);
};

// NEW: Mobile-specific performance optimizations

// Reduce Total Blocking Time by deferring non-critical JavaScript
export const deferNonCriticalJS = () => {
  if (typeof window === 'undefined') return;

  // Defer non-critical scripts
  const scripts = document.querySelectorAll('script[data-defer]');
  scripts.forEach(script => {
    if (script instanceof HTMLScriptElement) {
      script.defer = true;
      script.async = true;
    }
  });

  // Move non-critical scripts to end of body
  const nonCriticalScripts = document.querySelectorAll('script[data-non-critical]');
  nonCriticalScripts.forEach(script => {
    if (document.body && script.parentNode) {
      document.body.appendChild(script);
    }
  });
};

// Optimize for mobile devices
export const optimizeForMobile = () => {
  if (typeof window === 'undefined') return;

  // Detect mobile device
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  if (isMobile) {
    // Reduce animation complexity on mobile
    document.documentElement.style.setProperty('--animation-duration', '0.2s');
    
    // Optimize touch events
    document.addEventListener('touchstart', () => {}, { passive: true });
    document.addEventListener('touchmove', () => {}, { passive: true });
    
    // Reduce scroll complexity
    document.documentElement.style.setProperty('--scroll-behavior', 'auto');
  }
};

// Aggressive code splitting for mobile
export const enableMobileCodeSplitting = () => {
  if (typeof window === 'undefined') return;

  // Dynamically import components based on viewport
  const loadComponent = async (componentName: string) => {
    try {
      const componentModule = await import(`@/components/${componentName}`);
      return componentModule.default || componentModule;
    } catch (error) {
      console.warn(`Failed to load component ${componentName}:`, error);
      return null;
    }
  };

  // Load components only when needed
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const componentName = entry.target.getAttribute('data-component');
        if (componentName) {
          loadComponent(componentName);
          observer.unobserve(entry.target);
        }
      }
    });
  });

  // Observe component placeholders
  document.querySelectorAll('[data-component]').forEach(el => {
    observer.observe(el);
  });
};

// Optimize images for mobile
export const optimizeImagesForMobile = () => {
  if (typeof window === 'undefined') return;

  const images = document.querySelectorAll('img');
  images.forEach(img => {
    // Add loading="lazy" to non-critical images
    if (!img.classList.contains('critical')) {
      img.loading = 'lazy';
    }
    
    // Optimize srcset for mobile
    if (img.srcset) {
      const mobileSrcset = img.srcset
        .split(',')
        .filter(src => {
          const width = src.match(/(\d+)w/);
          return width && parseInt(width[1]) <= 768;
        })
        .join(',');
      
      if (mobileSrcset) {
        img.srcset = mobileSrcset;
      }
    }
  });
};

// Reduce JavaScript execution time
export const reduceJSExecutionTime = () => {
  if (typeof window === 'undefined') return;

  // Defer non-critical event listeners
  const deferEventListeners = () => {
    const elements = document.querySelectorAll('[data-defer-events]');
    elements.forEach(el => {
      const events = el.getAttribute('data-defer-events')?.split(',') || [];
      events.forEach(eventType => {
        el.addEventListener(eventType.trim(), () => {}, { passive: true });
      });
    });
  };

  // Schedule after page load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', deferEventListeners);
  } else {
    deferEventListeners();
  }
};

// Optimize CSS delivery
export const optimizeCSSDelivery = () => {
  if (typeof window === 'undefined') return;

  // Inline critical CSS
  const criticalCSS = `
    /* Critical CSS for above-the-fold content */
    body { 
      margin: 0; 
      font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    .antialiased { 
      -webkit-font-smoothing: antialiased; 
      -moz-osx-font-smoothing: grayscale; 
    }
    .pt-16 { padding-top: 4rem; }
    .md\\:pt-20 { padding-top: 5rem; }
    .min-h-screen { min-height: 100vh; }
    .container { width: 100%; margin: 0 auto; padding: 0 1rem; }
    .hidden { display: none; }
    .block { display: block; }
    .flex { display: flex; }
    .items-center { align-items: center; }
    .justify-center { justify-content: center; }
    .text-center { text-align: center; }
    .font-bold { font-weight: 700; }
    .text-xl { font-size: 1.25rem; }
    .text-2xl { font-size: 1.5rem; }
    .text-3xl { font-size: 1.875rem; }
    .text-4xl { font-size: 2.25rem; }
    .text-5xl { font-size: 3rem; }
    .text-6xl { font-size: 3.75rem; }
    .text-7xl { font-size: 4.5rem; }
    .text-8xl { font-size: 6rem; }
    .text-9xl { font-size: 8rem; }
  `;

  const style = document.createElement('style');
  style.textContent = criticalCSS;
  style.setAttribute('data-critical', 'true');
  document.head.insertBefore(style, document.head.firstChild);
};

// Initialize all mobile optimizations
export const initializeMobileOptimizations = () => {
  if (typeof window === 'undefined') return;

  // Run critical optimizations immediately
  optimizeCriticalPath();
  optimizeCSSDelivery();
  
  // Schedule non-critical optimizations
  scheduleIdleTask(() => {
    deferNonCriticalJS();
    optimizeForMobile();
    enableMobileCodeSplitting();
    optimizeImagesForMobile();
    reduceJSExecutionTime();
    warmCache([
      '/api/global',
      '/api/hero',
      '/api/footer',
      '/api/header'
    ]);
  }, 1000);
};
