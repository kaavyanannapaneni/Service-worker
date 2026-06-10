
// Cache response
const cacheName = 'v2'

// Call install event
self.addEventListener('install', (e) => {
  console.log('Service worker: installed')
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
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        // create a copy of response
        const cloneResponse = res.clone()
        // open cache
        caches.open(cacheName).then((cache) => {
          // add response to cache
          cache.put(e.request, cloneResponse)
        })
        return res
      })
      .catch((error) => {
        caches.match(e.request).then((res) => console.log('Return res', res))
      }),
  )
})
