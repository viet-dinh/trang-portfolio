/* Shared nav + footer, injected into every page.
   Mirrors the Figma "Top Navigation Bar" and footer "Block" exactly. */
(function () {
  var ARROW = '<span class="arw"><svg viewBox="0 0 20 20" fill="none"><path d="M4 10h11M11 5l5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';

  function navHTML(active) {
    function a(href, label, key) {
      return '<a class="' + (active === key ? 'active' : '') + '" href="' + href + '">' + label + '</a>';
    }
    return '' +
      '<header class="topnav">' +
        '<div class="nav-pill">' +
          '<a class="row" href="Home.html" style="gap:8px;align-items:center;padding:2px 7px;" aria-label="Trang Nguyen home">' +
            '<img class="mark" src="./assets/logo-nav.svg" alt="Trang Nguyen" style="width:34.412px;height:42.695px;">' +
          '</a>' +
          '<nav class="nav-links">' +
            a('Home.html', 'Home', 'home') +
            a('Playground.html', 'Playground', 'play') +
            a('About.html', 'About Me', 'about') +
            a('Home.html#contact', 'Contact', 'contact') +
          '</nav>' +
          '<div class="nav-right">' +
            '<a class="btn btn-primary" href="./assets/Trang Nguyen Resume.pdf" download="Trang Nguyen Resume.pdf" style="width:160px;">Resume</a>' +
          '</div>' +
        '</div>' +
      '</header>';
  }

  function contactItem(maskPath, text, iconColor, size, font) {
    var mask = "url(\"data:image/svg+xml," + maskPath + "\")";
    return '<div class="row" style="gap:8px;align-items:center;">' +
        '<span class="cicon" style="width:' + size + 'px;height:' + size + 'px;color:' + iconColor + ';-webkit-mask-image:' + mask + ';mask-image:' + mask + ';"></span>' +
        '<span style="' + font + '">' + text + '</span>' +
      '</div>';
  }

  var PHONE = "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='black' d='M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .7-.2 1z'/%3E%3C/svg%3E";
  var MAIL  = "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='black' d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm8 7L4 6.5V8l8 4.5L20 8V6.5L12 11z'/%3E%3C/svg%3E";
  var LOC   = "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill='black' d='M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z'/%3E%3C/svg%3E";

  function footerHTML() {
    var f = "font-family:'Poppins';font-weight:500;font-size:14px;line-height:20px;color:var(--ink);text-align:left;";
    return '' +
      '<section class="abs" style="left:0;top:var(--footer-top);width:1440px;height:268px;overflow:hidden;">' +
        '<div class="abs row" style="left:120px;top:72px;width:1200px;height:124px;justify-content:space-between;">' +
          '<div class="row" style="gap:12px;align-items:center;">' +
            '<div style="width:56px;height:56px;display:flex;justify-content:center;align-items:center;padding:4px;">' +
              '<img class="mark" src="./assets/logo-footer.svg" alt="" style="width:38.687px;height:48px;">' +
            '</div>' +
            '<span class="brand-word">Trang Nguyen</span>' +
          '</div>' +
          '<div class="row" style="width:540px;justify-content:space-between;">' +
            '<div class="col" style="gap:24px;">' +
              '<a href="Home.html" style="font-weight:500;font-size:16px;line-height:24px;color:var(--ink);">HOME</a>' +
              '<a href="About.html" style="font-weight:500;font-size:16px;line-height:24px;color:var(--ink);">ABOUT ME</a>' +
              '<a href="Playground.html" style="font-weight:500;font-size:16px;line-height:24px;color:var(--ink);">PLAY GROUND</a>' +
            '</div>' +
            '<div class="col" style="gap:24px;width:208px;">' +
              '<span style="font-weight:500;font-size:16px;line-height:24px;color:var(--ink);">CONTACT</span>' +
              '<div class="col" style="gap:8px;align-items:flex-start;">' +
                '<span style="' + f + '">0964 305 104</span>' +
                '<span style="' + f + '">thutrang19972000@gmail.com</span>' +
                '<span style="' + f + '">Ho Chi Minh City, Vietnam</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  window.Partials = {
    nav: navHTML,
    footer: footerHTML,
    contactItem: contactItem,
    icons: { PHONE: PHONE, MAIL: MAIL, LOC: LOC },
    ARROW: ARROW
  };

  document.addEventListener('DOMContentLoaded', function () {
    var navMount = document.querySelector('[data-nav]');
    if (navMount) {
      var active = navMount.getAttribute('data-nav');
      // Mount the nav as a fixed viewport overlay (outside the scaled .page,
      // which can't host a viewport-fixed element). site.js scales it in sync.
      var navWrap = document.createElement('div');
      navWrap.id = 'topnav-fixed';
      navWrap.style.cssText = 'position:fixed;top:0;left:0;width:1440px;transform-origin:top left;z-index:1000;';
      navWrap.innerHTML = navHTML(active);
      document.body.appendChild(navWrap);
      navMount.remove();
      if (window.__fit) window.__fit();
    }
    var footMount = document.querySelector('[data-footer]');
    if (footMount) {
      var top = footMount.getAttribute('data-footer');
      var wrap = document.createElement('div');
      wrap.innerHTML = footerHTML();
      var sec = wrap.firstChild;
      sec.style.setProperty('--footer-top', top + 'px');
      footMount.replaceWith(sec);
    }
  });
})();
