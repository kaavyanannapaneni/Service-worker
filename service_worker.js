// Cache pages
const cacheName = 'v1'

const cacheAssets = [
  'index.html',
  'about.html',
  '/style/style.css',
  '/script/main.js',
]

// Call install event
self.addEventListener('install', (e) => {
  console.log('Service worker: installed')
  e.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => {
        console.log('Service worker: Caching files')
        cache.addAll(cacheAssets)
      })
      .then(() => self.skipWaiting()),
  )
})

// Call Activate event
self.addEventListener('activate', (e) => {
  console.log('Service worker: activate')
  // clear old cache
  e.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cache) => {
          if (cache !== cacheName) {
            console.log('Service worker: clear old cache')
            return caches.delete(cache)
          }
        }),
      )
    }),
  )
})

// Show cache files / fetch event
self.addEventListener('fetch', (e) => {
  console.log('Service worker: fetching...')
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)))
})
