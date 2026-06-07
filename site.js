/* Shared: scale the fixed 1440 canvas to fit ANY viewport width.
   - Narrow screens (laptops, < 1440): scales down so content fits.
   - Wide PC monitors (>= 1440): scales UP to fill the width, so the
     full-bleed design fills the screen instead of pinning left.
   - Ultra-wide: capped at MAX_SCALE and centered (letterboxed) so text
     doesn't become absurdly large.
   The fixed sticky nav (#topnav-fixed) is transformed in sync. */
(function () {
  var DESIGN_W = 1440;
  var MAX_SCALE = 1.5; // cap upscaling on very large monitors

  function fit() {
    var page = document.querySelector('.page');
    var scaler = document.getElementById('scaler');
    var vw = document.documentElement.clientWidth;

    var scale = vw / DESIGN_W;
    if (scale > MAX_SCALE) scale = MAX_SCALE;

    var scaledW = DESIGN_W * scale;
    var offsetX = Math.max(0, (vw - scaledW) / 2); // center when capped

    var tf = 'translateX(' + offsetX + 'px) scale(' + scale + ')';

    if (page && scaler) {
      page.style.transformOrigin = 'top left';
      page.style.transform = tf;
      scaler.style.height = (page.offsetHeight * scale) + 'px';
    }
    var nav = document.getElementById('topnav-fixed');
    if (nav) {
      nav.style.transformOrigin = 'top left';
      nav.style.transform = tf;
    }
  }

  window.__fit = fit;
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  document.addEventListener('DOMContentLoaded', fit);
  fit();
})();
