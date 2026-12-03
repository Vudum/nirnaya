/* ============================================================
   EDIT YOUR CONTACT DETAILS HERE (used on the Contact page)
   ============================================================ */
const SITE = {
  phone:    '+91 98496 00106',
  whatsapp: '',            // digits only with country code, e.g. '919849600106' (leave empty to hide)
  email:    'swathi.vudum@gmail.com',
  address:  'Tirupati, Andhra Pradesh',
  hours:    'Mon – Sat · 10:00 AM – 7:00 PM',
  // Google Calendar appointment schedule (free, from swathi.vudum@gmail.com).
  // Paste EITHER the booking link (https://calendar.app.google/...)
  // OR the embed link (https://calendar.google.com/calendar/appointments/schedules/...)
  booking:  ''
};
/* ============================================================ */

  document.getElementById('year').textContent = new Date().getFullYear();

  // Preloader
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader').classList.add('done');
      document.body.classList.add('loaded');
    }, 1300);
  });
  setTimeout(() => { document.getElementById('loader').classList.add('done'); document.body.classList.add('loaded'); }, 3500);

  // Sticky header
  const hdr = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => hdr.classList.toggle('scrolled', scrollY > 40), {passive:true});

  // Mobile menu
  const ham = document.getElementById('hamburger'), mNav = document.getElementById('mobileNav');
  const setMenu = o => { mNav.classList.toggle('open', o); ham.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
  ham.addEventListener('click', () => setMenu(true));
  document.getElementById('mobileClose').addEventListener('click', () => setMenu(false));
  mNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
  document.querySelectorAll('.rv').forEach(el => io.observe(el));

  // BCI disclaimer (once per visit)
  (function(){
    const m = document.getElementById('bci'); let seen = false;
    try { seen = sessionStorage.getItem('bciOk') === '1'; } catch(e) {}
    if (!seen) m.classList.add('show');
    document.getElementById('bciOk').addEventListener('click', () => { try { sessionStorage.setItem('bciOk','1'); } catch(e) {} m.classList.remove('show'); });
    document.getElementById('bciNo').addEventListener('click', () => { location.href = 'https://www.google.com'; });
  })();

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;

  // Scroll progress fallback (browsers without scroll-driven animations)
  if (!CSS.supports('animation-timeline: scroll()')) {
    const bar = document.getElementById('progress');
    addEventListener('scroll', () => { const h = document.documentElement; bar.style.transform = `scaleX(${scrollY / (h.scrollHeight - innerHeight)})`; }, {passive:true});
  }

  // Animated counters
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, to = +el.dataset.count, from = +(el.dataset.from || 0), suf = el.dataset.suffix || '';
    if (reduce) return; const t0 = performance.now(), d = 1600;
    const tick = t => { const k = Math.min((t - t0) / d, 1), v = from + (to - from) * (1 - Math.pow(1 - k, 4)); el.textContent = Math.round(v) + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), {threshold:.6});
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

  if (fine && !reduce) {
    // Cursor + spotlight
    const cur = document.getElementById('cursor'), root = document.documentElement;
    let x = innerWidth/2, y = innerHeight/2, cx = x, cy = y;
    addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; root.style.setProperty('--mx', x + 'px'); root.style.setProperty('--my', y + 'px'); });
    (function loop(){ cx += (x - cx) * .18; cy += (y - cy) * .18; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    document.querySelectorAll('a,button').forEach(el => { el.addEventListener('pointerenter', () => cur.classList.add('hover')); el.addEventListener('pointerleave', () => cur.classList.remove('hover')); });

    // Magnetic buttons
    document.querySelectorAll('.btn,.svc-arr').forEach(b => {
      b.classList.add('magnetic');
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .25}px,${(e.clientY - r.top - r.height/2) * .35}px)`; });
      b.addEventListener('pointerleave', () => b.style.transform = '');
    });

    // 3D tilt on the hero arch
    const arch = document.getElementById('heroArch');
    if (arch) arch.parentElement.addEventListener('pointermove', e => { const r = arch.getBoundingClientRect(); const rx = ((e.clientY - r.top) / r.height - .5) * -10, ry = ((e.clientX - r.left) / r.width - .5) * 12; arch.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`; });
    if (arch) arch.parentElement.addEventListener('pointerleave', () => arch.style.transform = '');

    // Parallax
    const ghost = document.querySelector('.about .ghost'), qm = document.querySelector('.qmark');
    addEventListener('scroll', () => { const y = scrollY; if (ghost) ghost.style.transform = `translateY(${(ghost.parentElement.offsetTop - y) * .15}px)`; }, {passive:true});
  }

  // IST clock + booking calendar
  (function(){
    const ist = document.getElementById('istNow'), loc = document.getElementById('locNow'), lz = document.getElementById('locZone');
    if (ist) {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local';
      const f = (z) => new Intl.DateTimeFormat('en-IN',{timeZone:z,hour:'numeric',minute:'2-digit',hour12:true,weekday:'short',day:'numeric',month:'short'}).format(new Date());
      const tick = () => { ist.textContent = f('Asia/Kolkata'); loc.textContent = f(tz); };
      lz.textContent = tz.replace(/_/g,' ');
      if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') document.getElementById('locBox').style.display = 'none';
      tick(); setInterval(tick, 30000);
      // example conversion: 10:00 AM IST in visitor's zone
      const ex = document.getElementById('istEx');
      if (ex) { const d = new Date(); const ymd = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(d);
        const t = new Date(ymd + 'T10:00:00+05:30');
        ex.textContent = new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit',hour12:true,timeZoneName:'short'}).format(t); }
    }
    // time checker: visitor's local time -> IST
    const td = document.getElementById('tzDate'), tt = document.getElementById('tzTime');
    if (td) {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
      const pad = n => String(n).padStart(2,'0'); const now = new Date(Date.now() + 86400000);
      td.value = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}`;
      const fIST = d => new Intl.DateTimeFormat('en-IN',{timeZone:'Asia/Kolkata',weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit',hour12:true}).format(d) + ' IST';
      const upd = () => { if (!td.value || !tt.value) return; const d = new Date(`${td.value}T${tt.value}`); document.getElementById('tzIst').textContent = isNaN(d) ? '—' : fIST(d); };
      td.addEventListener('input', upd); tt.addEventListener('input', upd); upd();
      const ymd = new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date());
      const fl = d => new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',minute:'2-digit',hour12:true}).format(d);
      const zn = new Intl.DateTimeFormat('en-US',{timeZone:tz,timeZoneName:'short'}).formatToParts(new Date()).find(x=>x.type==='timeZoneName');
      document.getElementById('tzHours').textContent = `${fl(new Date(ymd+'T10:00:00+05:30'))} – ${fl(new Date(ymd+'T19:00:00+05:30'))} ${zn ? zn.value : ''}`;
      document.getElementById('tzWarnZone').textContent = (zn ? zn.value + ' · ' : '') + tz.replace(/_/g,' ');
      if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') { document.querySelector('.tz-check').style.display='none'; document.getElementById('tzWarn').style.display='none'; }
    }
    const box = document.getElementById('calBox'); if (!box) return;
    const url = (SITE.booking || '').trim();
    if (!url) { box.style.display = 'none'; document.getElementById('calSoon').style.display = 'block'; return; }
    if (url.includes('/appointments/schedules/')) {
      const src = url + (url.includes('?') ? '&' : '?') + 'gv=true';
      box.innerHTML = `<iframe src="${src}" title="Book an appointment" loading="lazy" style="border:0;width:100%;height:100%;min-height:680px"></iframe>`;
    } else {
      box.classList.add('as-btn');
      box.innerHTML = `<div class="open-book"><p>Bookings open in Google Calendar in a new tab.</p><a class="btn btn-solid" href="${url}" target="_blank" rel="noopener">Open Booking Calendar <span class="arr">→</span></a></div>`;
    }
  })();

  // Contact details + form
  (function(){
    document.querySelectorAll('[data-site]').forEach(el => {
      const k = el.dataset.site, v = SITE[k];
      if (!v) { const r = el.closest('.c-row'); if (r) r.remove(); return; }
      if (k === 'phone') el.innerHTML = `<a href="tel:${v.replace(/\s/g,'')}">${v}</a>`;
      else if (k === 'email') el.innerHTML = `<a href="mailto:${v}">${v}</a>`;
      else if (k === 'whatsapp') el.innerHTML = `<a href="https://wa.me/${v}" target="_blank" rel="noopener">Chat on WhatsApp</a>`;
      else el.innerHTML = `<span class="v">${v}</span>`;
    });
    const f = document.getElementById('cf'); if (!f) return;
    f.addEventListener('submit', () => {
      const em = f.querySelector('#email'), nm = f.querySelector('#name'), ty = f.querySelector('#type');
      f.querySelector('#replyto').value = (em.value || '').trim().toLowerCase();
      f.querySelector('#subject').value = `[Merit & Matter] New Inquiry — ${(nm.value || 'Prospective Client').trim()} (${ty.value})`;
      f.querySelector('[name=redirect]').value = new URL('thank-you.html', location.href).href;
      const b = f.querySelector('button[type=submit]'); b.disabled = true; b.firstChild.textContent = 'Sending… ';
    });
  })();
