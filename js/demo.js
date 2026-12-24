// RoadsideGarage demo: plays silently while it is on screen, and opens full screen on request.
{
  const video = document.getElementById('garageDemo');
  let stopped = false; // true once the visitor pauses it, so scrolling back doesn't restart it
  let leaving = false;

  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!stopped) video.play().catch(() => {}); // if autoplay is blocked, the poster and controls stay
      } else if (!video.paused) {
        leaving = true;
        video.pause();
      }
    }, { threshold: 0.6 }).observe(video);
    video.addEventListener('pause', () => { stopped = !leaving; leaving = false; });
    video.addEventListener('play', () => { stopped = false; });
  }

  document.getElementById('watchDemo').addEventListener('click', () => {
    video.currentTime = 0;
    video.play().catch(() => {});
    // iPhones only support full screen through the video element's own method
    if (video.requestFullscreen) video.requestFullscreen().catch(() => {});
    else video.webkitEnterFullscreen?.();
  });
}
