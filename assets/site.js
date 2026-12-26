(function () {
  var $ = function (s) { return document.querySelector(s); };
  document.querySelectorAll('.yr, #y').forEach(function (e) { e.textContent = new Date().getFullYear(); });

  var menu = $('.menu'), nav = $('.top nav');
  menu.addEventListener('click', function () {
    menu.setAttribute('aria-expanded', nav.classList.toggle('open'));
  });

  // Meta Pixel: only on pages with a cookie banner, and only after the visitor accepts.
  var banner = $('#cookie');
  if (!banner) return;
  function loadPixel() {
    if (window.fbq) return;
    !function(f,b,e,v,n,t,s){n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1195389679143314');
    fbq('track', 'PageView');
  }
  var saved = null;
  try { saved = localStorage.getItem('ah_cookie'); } catch (e) {}
  if (saved === '1') loadPixel();
  banner.hidden = saved !== null;
  banner.addEventListener('click', function (e) {
    var v = e.target.getAttribute('data-c');
    if (!v) return;
    try { localStorage.setItem('ah_cookie', v); } catch (err) {}
    banner.hidden = true;
    if (v === '1') loadPixel();
  });

  // Apply clicks count as Lead; a submitted embedded form counts as CompleteRegistration.
  document.querySelectorAll('a[href*="docs.google.com/forms"]').forEach(function (a) {
    a.addEventListener('click', function () { if (window.fbq) fbq('track', 'Lead', { content_name: 'Apply button' }); });
  });
  var form = $('.form iframe'), loads = 0, sent = false;
  if (form) form.addEventListener('load', function () {
    if (++loads > 1 && !sent && window.fbq) { sent = true; fbq('track', 'CompleteRegistration', { content_name: 'Companion application' }); }
  });
})();
