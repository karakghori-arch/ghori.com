(() => {
  const reveal = document.querySelector('#brand-reveal');
  const video = reveal?.querySelector('video');
  const skipButton = document.querySelector('#brand-reveal-skip');
  if (!reveal || !video || !skipButton) {
    console.error('The Karak Ghori brand reveal could not be initialized.');
    return;
  }

  let dismissed = false;
  let fallbackTimer;
  const closeReveal = () => {
    if (dismissed) return;
    dismissed = true;
    window.clearTimeout(fallbackTimer);
    document.removeEventListener('visibilitychange', handleVisibilityChange);
    window.removeEventListener('keydown', handleKeydown);
    reveal.classList.add('is-leaving');
    window.setTimeout(() => {
      reveal.hidden = true;
      video.pause();
    }, 600);
  };
  const handleKeydown = (event) => {
    if (event.key === 'Escape') closeReveal();
  };
  const startPlayback = () => {
    if (dismissed || document.visibilityState !== 'visible') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
      fallbackTimer = window.setTimeout(closeReveal, 1600);
      return;
    }

    window.clearTimeout(fallbackTimer);
    fallbackTimer = window.setTimeout(closeReveal, 7600);
    const playback = video.play();
    if (playback) {
      playback.catch((error) => {
        if (dismissed || document.visibilityState !== 'visible' || error.name === 'AbortError') return;
        console.error('Autoplay was unavailable for the Karak Ghori brand reveal.', error);
        window.clearTimeout(fallbackTimer);
        fallbackTimer = window.setTimeout(closeReveal, 2000);
      });
    }
  };
  const handleVisibilityChange = () => {
    if (document.visibilityState === 'visible') {
      startPlayback();
      return;
    }
    window.clearTimeout(fallbackTimer);
    video.pause();
  };

  skipButton.addEventListener('click', closeReveal);
  window.addEventListener('keydown', handleKeydown);
  document.addEventListener('visibilitychange', handleVisibilityChange);
  video.addEventListener('ended', closeReveal, { once: true });
  video.addEventListener('error', () => {
  console.error('The Karak Ghori intro video could not be played.', video.error);
    closeReveal();
  }, { once: true });
  skipButton.focus({ preventScroll: true });
  startPlayback();
})();
