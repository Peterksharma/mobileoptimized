'use client';

import { useEffect, useRef } from 'react';
import { warmCache } from '@/lib/performance';

export const ServiceWorkerRegistration = () => {
  const isRegistered = useRef(false);

  useEffect(() => {
    if (isRegistered.current || typeof window === 'undefined') return;

    const registerServiceWorker = async () => {
      try {
        if ('serviceWorker' in navigator) {
          // Wait for critical CSS to load before registering service worker
          await new Promise(resolve => {
            if (document.readyState === 'complete') {
              resolve(null);
            } else {
              window.addEventListener('load', resolve, { once: true });
            }
          });

          // Warm up cache with critical resources
          warmCache([
            '/logo/logo-placeHolder-small.webp'
          ]);

          const registration = await navigator.serviceWorker.register('/sw.js', {
            scope: '/',
            updateViaCache: 'none'
          });

          console.log('Service Worker registered successfully:', registration);

          // Handle service worker updates
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  // New service worker available, prompt user to refresh
                  if (confirm('New version available! Refresh to update?')) {
                    window.location.reload();
                  }
                }
              });
            }
          });

          // Handle service worker activation
          navigator.serviceWorker.addEventListener('controllerchange', () => {
            console.log('Service Worker activated');
            // Warm up cache after activation
            warmCache([
              '/logo/logo-placeHolder-small.webp'
            ]);
          });

          // Handle service worker errors
          navigator.serviceWorker.addEventListener('error', (error) => {
            console.error('Service Worker error:', error);
          });

          isRegistered.current = true;
        }
      } catch (error) {
        console.error('Service Worker registration failed:', error);
      }
    };

    // Register service worker after CSS has loaded to prevent interference
    const timer = setTimeout(registerServiceWorker, 500);
    return () => clearTimeout(timer);
  }, []);

  // Preconnect to external domains
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const preconnectLinks = [
      'https://fonts.googleapis.com',
      'https://fonts.gstatic.com'
    ];

    preconnectLinks.forEach(href => {
      const link = document.createElement('link');
      link.rel = 'preconnect';
      link.href = href;
      link.crossOrigin = 'anonymous';
      document.head.appendChild(link);
    });
  }, []);

  return null;
};
