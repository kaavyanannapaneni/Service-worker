// Check if service workers are supported

if ('serviceWorker' in navigator) {
  console.log('Serviceworker is supported')
  window.addEventListener('load', (e) => {
    navigator.serviceWorker
      // .register('../service_worker.js')
      .register('../service_worker_response.js')
      .then((reg) => console.log('Service worker: registered'))
      .catch((err) => {
        console.log('Service worker: not registerd', { err })
      })
  })
}
