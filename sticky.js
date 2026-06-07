/* Sticky case-study titles for the scaled fixed-canvas layout.
   CSS position:sticky can't reference the viewport from inside the
   transform:scale()'d .page, so we pin [data-sticky-title] elements by
   updating their absolute `top` on scroll, in design-pixel coordinates,
   clamped to their own section. */
(function () {
  var titles = [];

  function collect() {
    titles = [].slice.call(document.querySelectorAll('[data-sticky-title]')).map(function (el) {
      return {
        el: el,
        sec: el.closest('section'),
        natural: parseFloat(el.getAttribute('data-natural-top')) || 0
      };
    });
  }

  function update() {
    var page = document.querySelector('.page');
    if (!page) return;
    var scale = page.getBoundingClientRect().width / 1440 || 1;
    var scrollDesignY = window.scrollY / scale;
    var STICK = 120;   // design px below viewport top (clears the nav)
    var BOTTOM_PAD = 40;
    for (var i = 0; i < titles.length; i++) {
      var t = titles[i];
      if (!t.sec) continue;
      var S = t.sec.offsetTop;                 // section top in page coords
      var limit = t.sec.offsetHeight - t.el.offsetHeight - BOTTOM_PAD;
      var target = scrollDesignY + STICK - S;
      if (target < t.natural) target = t.natural;
      if (target > limit) target = limit;
      t.el.style.top = target + 'px';
    }
  }

  function init() { collect(); update(); }

  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('load', init);
  document.addEventListener('DOMContentLoaded', init);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
  init();
})();
