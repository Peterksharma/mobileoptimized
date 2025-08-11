'use client';

import { useEffect, useRef } from 'react';
import { 
  measurePerformance, 
  scheduleIdleTask, 
  initializeMobileOptimizations,
  deferNonCriticalJS,
  optimizeForMobile,
  enableMobileCodeSplitting,
  optimizeImagesForMobile,
  reduceJSExecutionTime
} from '@/lib/performance';

interface PerformanceMetrics {
  fcp: number;
  lcp: number;
  fid: number;
  cls: number;
  ttfb: number;
  tbt: number; // Total Blocking Time
  jsExecution: number; // JavaScript execution time
}

// Type definitions for performance entries
interface LayoutShift extends PerformanceEntry {
  value: number;
  hadRecentInput: boolean;
}

interface PerformanceEventTiming extends PerformanceEntry {
  processingStart: number;
  startTime: number;
}

export const PerformanceMonitor = () => {
  const metricsRef = useRef<PerformanceMetrics>({
    fcp: 0, lcp: 0, fid: 0, cls: 0, ttfb: 0, tbt: 0, jsExecution: 0
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Initialize mobile optimizations immediately
    initializeMobileOptimizations();

    // Track JavaScript execution start time
    const jsStartTime = performance.now();

    // Observe First Contentful Paint
    const fcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        if (entry.entryType === 'paint' && entry.name === 'first-contentful-paint') {
          metricsRef.current.fcp = entry.startTime;
          console.log('FCP:', metricsRef.current.fcp.toFixed(2), 'ms');
          measurePerformance('FCP', entry.startTime, 'First Contentful Paint');
        }
      });
    });

    // Observe Largest Contentful Paint
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        if (entry.entryType === 'largest-contentful-paint') {
          metricsRef.current.lcp = entry.startTime;
          console.log('LCP:', metricsRef.current.lcp.toFixed(2), 'ms');
          measurePerformance('LCP', entry.startTime, 'Largest Contentful Paint');
        }
      });
    });

    // Observe First Input Delay
    const fidObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        if (entry.entryType === 'first-input') {
          const firstInputEntry = entry as PerformanceEventTiming;
          metricsRef.current.fid = firstInputEntry.processingStart - firstInputEntry.startTime;
          console.log('FID:', metricsRef.current.fid.toFixed(2), 'ms');
          measurePerformance('FID', metricsRef.current.fid, 'First Input Delay');
        }
      });
    });

    // Observe Cumulative Layout Shift
    const clsObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        if (entry.entryType === 'layout-shift') {
          const layoutShiftEntry = entry as LayoutShift;
          if (!layoutShiftEntry.hadRecentInput) {
            metricsRef.current.cls += layoutShiftEntry.value;
            console.log('CLS:', metricsRef.current.cls.toFixed(3));
            measurePerformance('CLS', layoutShiftEntry.value, 'Cumulative Layout Shift');
          }
        }
      });
    });

    // Calculate TTFB from navigation timing
    const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigationEntry) {
      metricsRef.current.ttfb = navigationEntry.responseStart - navigationEntry.requestStart;
      console.log('TTFB:', metricsRef.current.ttfb.toFixed(2), 'ms');
      measurePerformance('TTFB', metricsRef.current.ttfb, 'Time to First Byte');
    }

    // Monitor JavaScript execution time
    measurePerformance('JS_Execution', 0, 'JavaScript Execution Start');

    try {
      fcpObserver.observe({ entryTypes: ['paint'] });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      fidObserver.observe({ entryTypes: ['first-input'] });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (error) {
      console.warn('Performance Observer not supported:', error);
    }

    // Schedule idle tasks for performance optimizations
    scheduleIdleTask(() => {
      // Optimize images
      const images = document.querySelectorAll('img');
      images.forEach(img => {
        if (img.classList.contains('lazy')) {
          img.classList.add('image-optimized');
        }
      });

      // Optimize scroll performance
      const scrollElements = document.querySelectorAll('.scroll-optimized');
      scrollElements.forEach(el => {
        el.classList.add('gpu-accelerated');
      });

      // Optimize layout thrashing
      const layoutElements = document.querySelectorAll('.layout-stable');
      layoutElements.forEach(el => {
        el.classList.add('paint-optimized');
      });
    });

    // Observe long tasks for Total Blocking Time calculation
    const longTaskObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        if (entry.entryType === 'longtask') {
          const longTaskEntry = entry as PerformanceEntry;
          const blockingTime = Math.max(0, longTaskEntry.duration - 50); // 50ms threshold
          metricsRef.current.tbt += blockingTime;
          
          console.warn('Long task detected:', longTaskEntry.duration.toFixed(2), 'ms, TBT:', metricsRef.current.tbt.toFixed(2), 'ms');
          measurePerformance('LongTask', longTaskEntry.duration, 'Long Task Warning');
          measurePerformance('TBT', metricsRef.current.tbt, 'Total Blocking Time');
        }
      });
    });

    try {
      longTaskObserver.observe({ entryTypes: ['longtask'] });
    } catch (error) {
      console.warn('Long task observer not supported:', error);
    }

    // Monitor memory usage if available
    if ('memory' in performance) {
      const memory = (performance as Performance & { memory: { usedJSHeapSize: number; totalJSHeapSize: number } }).memory;
      console.log('Memory usage:', {
        used: Math.round(memory.usedJSHeapSize / 1024 / 1024),
        total: Math.round(memory.totalJSHeapSize / 1024 / 1024)
      }, 'MB');
    }

    // Calculate final JavaScript execution time
    const jsEndTime = performance.now();
    metricsRef.current.jsExecution = jsEndTime - jsStartTime;
    measurePerformance('JS_Execution_Total', metricsRef.current.jsExecution, 'Total JavaScript Execution Time');

    return () => {
      fcpObserver.disconnect();
      lcpObserver.disconnect();
      fidObserver.disconnect();
      clsObserver.disconnect();
      longTaskObserver.disconnect();
    };
  }, []);

  // Monitor scroll performance
  useEffect(() => {
    if (typeof window === 'undefined') return;

    let scrollCount = 0;
    let resizeCount = 0;
    let scrollTimer: NodeJS.Timeout;
    let resizeTimer: NodeJS.Timeout;

    const handleScroll = () => {
      scrollCount++;
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        if (scrollCount > 100) {
          console.warn('High scroll frequency detected:', scrollCount, 'events in 1 second');
        }
        scrollCount = 0;
      }, 1000);
    };

    const handleResize = () => {
      resizeCount++;
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (resizeCount > 10) {
          console.warn('High resize frequency detected:', resizeCount, 'events in 1 second');
        }
        resizeCount = 0;
      }, 1000);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      clearTimeout(scrollTimer);
      clearTimeout(resizeTimer);
    };
  }, []);

  // Additional mobile optimizations
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Run mobile-specific optimizations after initial render
    const timer = setTimeout(() => {
      deferNonCriticalJS();
      optimizeForMobile();
      enableMobileCodeSplitting();
      optimizeImagesForMobile();
      reduceJSExecutionTime();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return null;
};
