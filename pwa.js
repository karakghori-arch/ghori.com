(() => {
  if (location.protocol !== 'https:' || !('serviceWorker' in navigator)) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch((error) => {
      console.error('Karak Ghori offline support could not be enabled.', error);
    });
  });
})();
