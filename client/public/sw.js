// Enhanced Service Worker for Mobile Performance
const CACHE_NAME = 'mobile-optimized-v3';
const STATIC_CACHE = 'static-v3';
const DYNAMIC_CACHE = 'dynamic-v3';

// Critical resources to cache immediately
const CRITICAL_RESOURCES = [
  '/',
  '/offline',
  '/api/global',
  '/api/hero',
  '/api/header',
  '/api/footer'
];

// Static assets to cache
const STATIC_ASSETS = [
  '/favicon.ico',
  '/manifest.json',
  '/logo/logo-placeHolder-small.webp',
  '/file.svg',
  '/globe.svg',
  '/window.svg'
];

// Install event - cache critical resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => {
        console.log('Caching critical resources');
        return cache.addAll(CRITICAL_RESOURCES);
      })
      .then(() => {
        console.log('Critical resources cached');
        return self.skipWaiting();
      })
      .catch(error => {
        console.error('Failed to cache critical resources:', error);
      })
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => {
        return Promise.all(
          cacheNames.map(cacheName => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log('Deleting old cache:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('Service worker activated');
        return self.clients.claim();
      })
  );
});

// Fetch event - implement cache-first strategy for mobile
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests
  if (request.method !== 'GET') {
    return;
  }

  // Handle API requests with cache-first strategy
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      caches.open(DYNAMIC_CACHE)
        .then(cache => {
          return cache.match(request)
            .then(response => {
              if (response) {
                // Return cached response immediately
                return response;
              }
              
              // Fetch from network and cache
              return fetch(request)
                .then(networkResponse => {
                  if (networkResponse.ok) {
                    cache.put(request, networkResponse.clone());
                  }
                  return networkResponse;
                })
                .catch(() => {
                  // Return offline fallback for API requests
                  return new Response(JSON.stringify({ error: 'Offline' }), {
                    status: 503,
                    headers: { 'Content-Type': 'application/json' }
                  });
                });
            });
        })
    );
    return;
  }

  // Handle static assets with cache-first strategy
  if (STATIC_ASSETS.includes(url.pathname)) {
    event.respondWith(
      caches.open(STATIC_CACHE)
        .then(cache => {
          return cache.match(request)
            .then(response => {
              if (response) {
                return response;
              }
              return fetch(request)
                .then(networkResponse => {
                  cache.put(request, networkResponse.clone());
                  return networkResponse;
                });
            });
        })
    );
    return;
  }

  // Handle HTML pages with network-first strategy
  if (request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then(response => {
          if (response.ok) {
            const responseClone = response.clone();
            caches.open(DYNAMIC_CACHE)
              .then(cache => cache.put(request, responseClone));
          }
          return response;
        })
        .catch(() => {
          return caches.open(DYNAMIC_CACHE)
            .then(cache => cache.match('/offline'));
        })
    );
    return;
  }

  // Handle other resources with stale-while-revalidate strategy
  event.respondWith(
    caches.open(DYNAMIC_CACHE)
      .then(cache => {
        return cache.match(request)
          .then(cachedResponse => {
            const fetchPromise = fetch(request)
              .then(networkResponse => {
                if (networkResponse.ok) {
                  cache.put(request, networkResponse.clone());
                }
                return networkResponse;
              })
              .catch(() => cachedResponse);

            return cachedResponse || fetchPromise;
          });
      })
  );
});

// Background sync for offline actions
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    event.waitUntil(
      // Perform background sync tasks
      console.log('Background sync triggered')
    );
  }
});

// Push notification handling
self.addEventListener('push', (event) => {
  if (event.data) {
    const data = event.data.json();
    const options = {
      body: data.body,
      icon: '/logo/logo-placeHolder-small.webp',
      badge: '/logo/logo-placeHolder-small.webp',
      vibrate: [100, 50, 100],
      data: {
        dateOfArrival: Date.now(),
        primaryKey: 1
      }
    };

    event.waitUntil(
      self.registration.showNotification(data.title, options)
    );
  }
});

// Message handling for performance optimizations
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'CACHE_URLS') {
    event.waitUntil(
      caches.open(DYNAMIC_CACHE)
        .then(cache => {
          return cache.addAll(event.data.urls);
        })
    );
  }
});

// Preload critical resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then(cache => {
        // Preload critical CSS and JS
        const criticalResources = [
          '/api/global',
          '/api/hero',
          '/api/header',
          '/api/footer'
        ];
        
        return Promise.all(
          criticalResources.map(url => 
            cache.add(url).catch(error => 
              console.warn(`Failed to preload ${url}:`, error)
            )
          )
        );
      })
  );
});

// Optimize for mobile devices
const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

if (isMobile) {
  // Mobile-specific optimizations
  self.addEventListener('fetch', (event) => {
    const { request } = event;
    
    // Optimize image requests for mobile
    if (request.destination === 'image') {
      event.respondWith(
        caches.open(DYNAMIC_CACHE)
          .then(cache => {
            return cache.match(request)
              .then(response => {
                if (response) {
                  return response;
                }
                
                // For mobile, use lower quality images when possible
                const url = new URL(request.url);
                if (url.searchParams.has('quality')) {
                  url.searchParams.set('quality', '75'); // Reduce quality for mobile
                }
                
                return fetch(url.toString())
                  .then(networkResponse => {
                    if (networkResponse.ok) {
                      cache.put(request, networkResponse.clone());
                    }
                    return networkResponse;
                  });
              });
          })
      );
    }
  });
}
