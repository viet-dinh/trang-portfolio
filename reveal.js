/* Scroll reveal: content fades + rises as it enters the viewport.
   Runs synchronously at end of body so targets are hidden before first paint
   (no flash). Decorative layers (orbs, full-bleed bg images, gradient
   overlays) and self-animating elements are skipped. Staggered per section. */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var SKIP_IDS = { 'hero-cursor': 1, 'about-cta': 1 };
  var targets = [];

  document.querySelectorAll('section').forEach(function (sec) {
    var idx = 0;
    Array.prototype.forEach.call(sec.children, function (el) {
      if (el.id && SKIP_IDS[el.id]) return;
      var hasText = (el.textContent || '').trim().length > 0;
      var hasImg = el.querySelector && el.querySelector('img,[style*="background-image"],[class*="img"]');
      var fullBleed = el.offsetWidth >= 1400;
      if (!hasText && !hasImg) return;      // pure decorative: orbs, overlays
      if (!hasText && fullBleed) return;    // full-bleed background image layer
      el.classList.add('reveal');
      el.style.transitionDelay = Math.min(idx * 110, 440) + 'ms';
      idx++;
      targets.push(el);
    });
  });

  if (!('IntersectionObserver' in window)) {
    targets.forEach(function (t) { t.classList.add('reveal-tr', 'in'); });
    return;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0, rootMargin: '0px 0px -18% 0px' });

  function revealVisible() {
    var vh = window.innerHeight || document.documentElement.clientHeight;
    targets.forEach(function (t) {
      if (t.classList.contains('in')) return;
      var r = t.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) { t.classList.add('in'); io.unobserve(t); }
    });
  }

  // Enable transitions only AFTER the hidden state has painted, so content
  // only ever animates IN (never a fade-out flash), then start observing.
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      targets.forEach(function (t) { t.classList.add('reveal-tr'); });
      targets.forEach(function (t) { io.observe(t); });
      revealVisible();
    });
  });

  window.addEventListener('load', revealVisible);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) revealVisible(); });
})();
