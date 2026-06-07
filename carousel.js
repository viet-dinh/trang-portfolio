/* Seamless marquee carousels. Any [data-marquee] track gets its children
   duplicated and scrolled continuously; pauses on hover, draggable to scrub. */
(function () {
  function init() {
    document.querySelectorAll('[data-marquee]').forEach(function (track) {
      var dir = track.getAttribute('data-marquee') || 'left';
      var speed = parseFloat(track.getAttribute('data-speed') || '40'); // px/sec
      // duplicate for seamless loop
      var original = track.innerHTML;
      track.innerHTML = original + original;
      var half = track.scrollWidth / 2;
      var from = 0, to = -half;
      if (dir === 'right') { from = -half; to = 0; }
      var anim = track.animate(
        [{ transform: 'translateX(' + from + 'px)' }, { transform: 'translateX(' + to + 'px)' }],
        { duration: (half / speed) * 1000, iterations: Infinity }
      );
      var wrap = track.parentElement;
      // carousel runs continuously (no hover pause)
    });
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function(){ setTimeout(init, 50); });
  } else {
    window.addEventListener('load', init);
  }
})();
