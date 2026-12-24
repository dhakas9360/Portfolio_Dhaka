// Ratings count up the first time they come into view. The real numbers are in the HTML,
// so they are still right without JavaScript or with reduced motion.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    observer.unobserve(target);
    const text = target.textContent;
    const goal = parseInt(text, 10);
    const suffix = text.replace(/^\d+/, '');
    const start = performance.now();
    requestAnimationFrame(function tick(now) {
      const progress = Math.min(Math.max(now - start, 0) / 1200, 1);
      target.textContent = Math.round(goal * (1 - (1 - progress) ** 3)) + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    });
  }), { threshold: 0.5 });
  document.querySelectorAll('.stat-value').forEach(value => observer.observe(value));
}
