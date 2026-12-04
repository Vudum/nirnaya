/* ============================================================
   EDIT YOUR CONTACT DETAILS HERE (used on the Contact page)
   ============================================================ */
var SITE = {
  phone:    '+91 98496 00106',
  whatsapp: '',            // digits only with country code, e.g. '919849600106' (leave empty to hide)
  email:    'swathi.vudum@gmail.com',
  address:  'Tirupati, Andhra Pradesh',
  hours:    'Mon – Sat · 10:00 AM – 7:00 PM'
};
/* ============================================================ */

(function () {
  var $ = function (id) { return document.getElementById(id); };

  var yr = $('year'); if (yr) yr.textContent = new Date().getFullYear();

  // Start hero animation right away (no loading screen)
  requestAnimationFrame(function () { document.body.classList.add('loaded'); });

  // Sticky header
  var hdr = $('siteHeader');
  var onScroll = function () { hdr.classList.toggle('scrolled', window.pageYOffset > 40); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Mobile menu
  var ham = $('hamburger'), mNav = $('mobileNav');
  var setMenu = function (o) { mNav.classList.toggle('open', o); ham.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
  ham.addEventListener('click', function () { setMenu(true); });
  $('mobileClose').addEventListener('click', function () { setMenu(false); });
  Array.prototype.forEach.call(mNav.querySelectorAll('a'), function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // Reveal on scroll (shows everything at once on very old browsers)
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: .12 });
    Array.prototype.forEach.call(rv, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(rv, function (el) { el.classList.add('in'); });
  }

  // Bar Council disclaimer: shown once per browser; re-shown after 30 days
  var m = $('bci');
  if (m) {
    var KEY = 'mm_bci_ok', DAYS = 30, seen = false;
    try { var t = +localStorage.getItem(KEY); seen = t && (Date.now() - t) < DAYS * 864e5; } catch (e) {}
    if (!seen) m.classList.add('show');
    $('bciOk').addEventListener('click', function () { try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {} m.classList.remove('show'); });
    $('bciNo').addEventListener('click', function () { location.href = 'https://www.google.com'; });
  }

  // Gentle 3D tilt on the home photo (desktop mouse only)
  var fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var arch = $('heroArch');
  if (arch && fine && !reduce) {
    arch.parentElement.addEventListener('pointermove', function (e) { var r = arch.getBoundingClientRect(); arch.style.transform = 'perspective(1000px) rotateX(' + (((e.clientY - r.top) / r.height - .5) * -8) + 'deg) rotateY(' + (((e.clientX - r.left) / r.width - .5) * 10) + 'deg)'; });
    arch.parentElement.addEventListener('pointerleave', function () { arch.style.transform = ''; });
  }

  // Contact details
  Array.prototype.forEach.call(document.querySelectorAll('[data-site]'), function (el) {
    var k = el.getAttribute('data-site'), v = SITE[k];
    if (!v) { var r = el.closest ? el.closest('.c-row') : null; if (r) r.parentNode.removeChild(r); return; }
    if (k === 'phone') el.innerHTML = '<a href="tel:' + v.replace(/\s/g, '') + '">' + v + '</a>';
    else if (k === 'email') el.innerHTML = '<a href="mailto:' + v + '">' + v + '</a>';
    else if (k === 'whatsapp') el.innerHTML = '<a href="https://wa.me/' + v + '" target="_blank" rel="noopener">Chat on WhatsApp</a>';
    else el.innerHTML = '<span class="v">' + v + '</span>';
  });

  // Appointment form
  var f = $('cf');
  if (f) {
    var d = $('date');
    if (d) { var t = new Date(Date.now() + 864e5), p = function (n) { return (n < 10 ? '0' : '') + n; }; d.min = t.getFullYear() + '-' + p(t.getMonth() + 1) + '-' + p(t.getDate()); }
    // Optional appointment: date/time only shown (and sent) when ticked
    var want = $('wantAppt'), box = $('apptFields');
    var sync = function () {
      box.hidden = !want.checked;
      Array.prototype.forEach.call(box.querySelectorAll('input,select'), function (el) { el.disabled = !want.checked; });
    };
    want.addEventListener('change', sync); sync();
    f.addEventListener('submit', function () {
      var nm = ($('name').value || 'Client').trim();
      $('replyto').value = ($('email').value || '').trim().toLowerCase();
      $('subject').value = '[Merit & Matter] ' + (want.checked ? 'Appointment Request' : 'New Message') + ' — ' + nm + ' (' + $('type').value + ')';
      f.querySelector('[name=redirect]').value = new URL('thank-you.html', location.href).href;
      var b = f.querySelector('button[type=submit]'); b.disabled = true; b.firstChild.textContent = 'Sending… ';
    });
  }
})();
