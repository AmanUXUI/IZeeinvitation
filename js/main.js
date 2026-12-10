/* IZee MBA Graduation Day 2026 — interactions */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';

  /* ------------------------------------------------------------------
     Generative ornaments: guilloche (diploma security print), laurel
  ------------------------------------------------------------------ */
  function guilloche(svg, { R = 60, r = 23, d = 40, loops = 1, turns = 360, steps = 1400, scale = 1, rings = 1, ringStep = 0 }) {
    if (!svg) return;
    for (let k = 0; k < rings; k++) {
      const RR = R + k * ringStep, dd = d + k * ringStep * .6;
      let p = '';
      const tMax = (Math.PI * 2) * (turns / 360) * loops;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * tMax;
        const x = ((RR - r) * Math.cos(t) + dd * Math.cos(((RR - r) / r) * t)) * scale;
        const y = ((RR - r) * Math.sin(t) - dd * Math.sin(((RR - r) / r) * t)) * scale;
        p += (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2);
      }
      const path = document.createElementNS(NS, 'path');
      path.setAttribute('d', p);
      svg.appendChild(path);
    }
  }
  guilloche($('#certGuilloche'), { R: 96, r: 37, d: 52, loops: 37, steps: 3200, scale: .9 });
  guilloche($('#rosette'), { R: 50, r: 14, d: 22, loops: 7, steps: 1200, scale: .95 });
  guilloche($('#bigGuilloche'), { R: 90, r: 31, d: 58, loops: 31, steps: 3600, scale: .95, rings: 2, ringStep: -18 });

  function laurel(svg) {
    if (!svg) return;
    const g = document.createElementNS(NS, 'g');
    g.setAttribute('fill', 'currentColor');
    const side = (dir) => {
      const leaves = 15, rad = 178;
      for (let i = 0; i < leaves; i++) {
        const a = (110 + i * 9.2) * Math.PI / 180;        // sweep up the side
        const x = dir * Math.cos(a) * rad, y = Math.sin(a) * rad;
        const rot = (dir === 1 ? (110 + i * 9.2) + 90 + 28 : 180 - (110 + i * 9.2) - 90 - 28);
        const size = 1 - i * .025;
        [-1, 1].forEach((side2) => {
          const e = document.createElementNS(NS, 'ellipse');
          e.setAttribute('cx', 0); e.setAttribute('cy', 0);
          e.setAttribute('rx', 5.2 * size); e.setAttribute('ry', 14 * size);
          e.setAttribute('opacity', side2 === 1 ? .9 : .55);
          e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot + side2 * 32 * dir}) translate(0 -12)`);
          g.appendChild(e);
        });
      }
      const stem = document.createElementNS(NS, 'path');
      const a0 = 110 * Math.PI / 180, a1 = (110 + 14 * 9.2) * Math.PI / 180;
      stem.setAttribute('d', `M${dir * Math.cos(a0) * 178} ${Math.sin(a0) * 178} A178 178 0 0 ${dir === 1 ? 1 : 0} ${dir * Math.cos(a1) * 178} ${Math.sin(a1) * 178}`);
      stem.setAttribute('fill', 'none'); stem.setAttribute('stroke', 'currentColor'); stem.setAttribute('stroke-width', '1.2');
      g.appendChild(stem);
    };
    side(1); side(-1);
    svg.appendChild(g);
  }
  laurel($('#laurel'));

  /* Door corner flourishes */
  $$('.door__art').forEach((art) => {
    const pos = [['top', 'left', 0], ['top', 'right', 90], ['bottom', 'right', 180], ['bottom', 'left', 270]];
    pos.forEach(([v, h, rot]) => {
      const s = document.createElementNS(NS, 'svg');
      s.setAttribute('viewBox', '0 0 100 100');
      s.classList.add('corner');
      s.style[v] = 'clamp(26px,3.6vw,44px)'; s.style[h] = 'clamp(26px,3.6vw,44px)';
      s.style.transform = `rotate(${rot}deg)`;
      s.innerHTML = '<g fill="none" stroke="currentColor" stroke-width="1"><path d="M2 60V2h58"/><path d="M10 50V10h40"/><path d="M10 10c14 4 22 12 26 26"/><path d="M10 10c4 14 12 22 26 26"/><circle cx="38" cy="38" r="3" fill="currentColor"/><path d="M2 2l8 8"/></g>';
      art.appendChild(s);
    });
  });

  /* ------------------------------------------------------------------
     Gold fleck + mortarboard particle system (canvas)
  ------------------------------------------------------------------ */
  const cv = $('#flecks'), ctx = cv.getContext('2d');
  let W = 0, H = 0, DPR = Math.min(devicePixelRatio || 1, 2), parts = [], ambient = true;
  const golds = ['#ECD59A', '#C9A45C', '#FFF3CF', '#8A6A2C'];
  function resize() { W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0); }
  addEventListener('resize', resize); resize();

  function fleck(x, y, burst) {
    const a = Math.random() * Math.PI * 2, v = burst ? 4 + Math.random() * 9 : .2 + Math.random() * .5;
    return {
      x, y,
      vx: burst ? Math.cos(a) * v : (Math.random() - .5) * .3,
      vy: burst ? Math.sin(a) * v - 4 : v,
      w: 3 + Math.random() * 5, h: 1.5 + Math.random() * 3,
      r: Math.random() * 6, vr: (Math.random() - .5) * .2,
      c: golds[(Math.random() * golds.length) | 0],
      cap: burst && Math.random() < .16,
      life: burst ? 1 : 0, burst,
    };
  }
  function drawCap(p) {
    const s = 9;
    ctx.fillStyle = '#120C0B';
    ctx.beginPath(); ctx.moveTo(0, -s * .55); ctx.lineTo(s, 0); ctx.lineTo(0, s * .55); ctx.lineTo(-s, 0); ctx.closePath(); ctx.fill();
    ctx.fillRect(-s * .55, 0, s * 1.1, s * .45);
    ctx.strokeStyle = '#ECD59A'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * .8, s * .3); ctx.lineTo(s * .8, s * .9); ctx.stroke();
  }
  function tick() {
    ctx.clearRect(0, 0, W, H);
    if (ambient && parts.length < (W < 768 ? 26 : 44) && Math.random() < .25) parts.push(fleck(Math.random() * W, -10, false));
    parts = parts.filter((p) => {
      if (p.burst) { p.vx *= .985; p.vy += .16; p.life -= .006; } else { p.vx += Math.sin((p.y + p.x) * .01) * .01; }
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.globalAlpha = p.burst ? Math.max(p.life, 0) : .55;
      if (p.cap) drawCap(p); else { ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2))); }
      ctx.restore();
      return p.y < H + 30 && (!p.burst || p.life > 0);
    });
    requestAnimationFrame(tick);
  }
  if (!reduce) requestAnimationFrame(tick);
  function burst(x, y, n = 160) { if (reduce) return; for (let i = 0; i < n; i++) parts.push(fleck(x, y, true)); }

  /* ------------------------------------------------------------------
     Screen 01: break the seal → open the folio
  ------------------------------------------------------------------ */
  const opening = $('#opening'), seal = $('#seal');
  let opened = false;
  function openInvite() {
    if (opened) return; opened = true;
    if (!musicStarted) startMusic();
    const r = seal.getBoundingClientRect();
    opening.classList.add('is-opening');
    if (navigator.vibrate) navigator.vibrate(30);
    setTimeout(() => { burst(r.left + r.width / 2, r.top + r.height / 2); opening.classList.add('is-open'); }, reduce ? 0 : 420);
    setTimeout(() => {
      document.body.classList.remove('is-locked');
      opening.setAttribute('aria-hidden', 'true');
      $('#main').focus?.();
      revealVisible();
    }, reduce ? 50 : 1500);
    setTimeout(() => { opening.style.display = 'none'; }, 2700);
  }
  seal.addEventListener('click', openInvite);
  document.addEventListener('keydown', (e) => { if (!opened && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openInvite(); } });
  if (location.hash && location.hash !== '#') { /* deep link skips the ceremony */
    opened = true; opening.style.display = 'none'; document.body.classList.remove('is-locked');
  }

  /* ------------------------------------------------------------------
     Scroll reveals
  ------------------------------------------------------------------ */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: .18, rootMargin: '0px 0px -6% 0px' });
  function revealVisible() { $$('[data-reveal]').forEach((el) => io.observe(el)); }
  if (opened || reduce) revealVisible();

  /* ------------------------------------------------------------------
     Chrome: rail state, dark-section detection, progress
  ------------------------------------------------------------------ */
  const topbar = $('.topbar'), rail = $('.rail'), bar = $('#progressBar');
  const darkIds = new Set(['countdown', 'closing']);
  const sections = $$('[data-section]');
  function onScroll() {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    topbar.classList.toggle('scrolled', y > 40);
    const probe = innerHeight * .45;
    let current = sections[0];
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= probe) current = s; });
    const top = sections.find((s) => { const b = s.getBoundingClientRect(); return b.top <= 40 && b.bottom > 40; });
    const marquee = $('.marquee').getBoundingClientRect();
    topbar.classList.toggle('on-dark', (!!top && darkIds.has(top.id)) || (marquee.top <= 40 && marquee.bottom > 40));
    rail.classList.toggle('on-dark', darkIds.has(current.id));
    $$('.rail a').forEach((a) => a.classList.toggle('active', a.dataset.nav === current.id));
  }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ------------------------------------------------------------------
     Screen 03: move the tassel (right → left) to reveal the date
  ------------------------------------------------------------------ */
  const mortar = $('#mortar'), tassel = $('#tassel'), dateCard = $('#dateCard');
  let revealed = false, autoTimer;
  function revealDate() {
    if (revealed) return; revealed = true;
    mortar.classList.add('moved'); tassel.style.removeProperty('--ang');
    dateCard.classList.add('revealed');
    const r = $('.date__num').getBoundingClientRect();
    setTimeout(() => burst(r.left + r.width / 2, r.top + r.height / 2, 70), 500);
  }
  tassel.addEventListener('click', revealDate);
  let dragging = false, cx = 0, cy = 0;
  tassel.addEventListener('pointerdown', (e) => {
    if (revealed) return;
    dragging = true; tassel.classList.add('dragging'); tassel.setPointerCapture(e.pointerId);
    const b = tassel.getBoundingClientRect(); cx = b.left; cy = b.top;
  });
  tassel.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    let ang = Math.atan2(Math.max(e.clientY - cy, 4), e.clientX - cx) * 180 / Math.PI;
    ang = Math.min(Math.max(ang, 8), 172);
    tassel.style.setProperty('--ang', ang + 'deg');
    if (ang > 140) { dragging = false; tassel.classList.remove('dragging'); revealDate(); }
  });
  const endDrag = () => { if (!dragging) return; dragging = false; tassel.classList.remove('dragging'); tassel.style.removeProperty('--ang'); };
  tassel.addEventListener('pointerup', endDrag); tassel.addEventListener('pointercancel', endDrag);
  new IntersectionObserver((en) => {
    en.forEach((e) => {
      clearTimeout(autoTimer);
      if (e.isIntersecting) autoTimer = setTimeout(revealDate, reduce ? 0 : 3200); // never keep the date hidden
    });
  }, { threshold: .5 }).observe(dateCard);

  /* ------------------------------------------------------------------
     Screen 04: live countdown
     The event time was not provided — counting down to the start of
     17 Dec 2026 (IST). Update TARGET if a start time is confirmed.
  ------------------------------------------------------------------ */
  const TARGET = new Date('2026-12-17T00:00:00+05:30').getTime();
  const els = { d: $('[data-unit="d"]'), h: $('[data-unit="h"]'), m: $('[data-unit="m"]'), s: $('[data-unit="s"]') };
  function setUnit(el, v) {
    const s = String(v).padStart(2, '0');
    if (el.textContent !== s) {
      el.textContent = s;
      if (!reduce) { el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }
    }
  }
  function countdown() {
    let diff = Math.max(0, TARGET - Date.now());
    const d = Math.floor(diff / 864e5); diff -= d * 864e5;
    const h = Math.floor(diff / 36e5); diff -= h * 36e5;
    const m = Math.floor(diff / 6e4); diff -= m * 6e4;
    const s = Math.floor(diff / 1e3);
    setUnit(els.d, d); setUnit(els.h, h); setUnit(els.m, m); setUnit(els.s, s);
  }
  countdown(); setInterval(countdown, 1000);

  /* Add to calendar (all-day event) */
  const EVT = {
    title: 'IZee MBA Graduation Day 2026',
    details: 'IZee Family cordially invites you to MBA Graduation Day 2026, celebrating the achievements of the MBA Class of 2026.',
    location: 'IZee Business School, South Campus, Jigani, Bengaluru',
  };
  $('#gcal').href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + '&text=' + encodeURIComponent(EVT.title)
    + '&dates=20261217/20261218'
    + '&details=' + encodeURIComponent(EVT.details)
    + '&location=' + encodeURIComponent(EVT.location);
  $('#ics').addEventListener('click', () => {
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//IZee Business School//MBA Graduation Day 2026//EN', 'CALSCALE:GREGORIAN',
      'BEGIN:VEVENT', 'UID:izee-graduation-2026@izee', 'DTSTAMP:20261209T000000Z',
      'DTSTART;VALUE=DATE:20261217', 'DTEND;VALUE=DATE:20261218',
      'SUMMARY:' + EVT.title, 'DESCRIPTION:' + EVT.details.replace(/,/g, '\\,'), 'LOCATION:' + EVT.location.replace(/,/g, '\\,'),
      'END:VEVENT', 'END:VCALENDAR',
    ].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    a.download = 'IZee-MBA-Graduation-Day-2026.ics';
    document.body.appendChild(a); a.click(); a.remove();
    closeMenu();
  });
  const calBtn = $('#calBtn'), calMenu = $('#calMenu');
  function closeMenu() { calMenu.hidden = true; calBtn.setAttribute('aria-expanded', 'false'); }
  calBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = calMenu.hidden; calMenu.hidden = !open; calBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => { if (!calMenu.contains(e.target)) closeMenu(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* ------------------------------------------------------------------
     Screen 06: tossed caps
  ------------------------------------------------------------------ */
  const toss = $('#toss');
  if (!reduce && toss) {
    const n = innerWidth < 768 ? 9 : 16;
    for (let i = 0; i < n; i++) {
      const s = document.createElementNS(NS, 'svg');
      s.setAttribute('viewBox', '0 0 64 48');
      const size = 34 + Math.random() * 46;
      s.style.width = size + 'px';
      s.style.left = (4 + Math.random() * 92) + '%';
      s.style.setProperty('--dur', (8 + Math.random() * 6).toFixed(1) + 's');
      s.style.setProperty('--delay', (Math.random() * 8).toFixed(1) + 's');
      s.style.setProperty('--dx', ((Math.random() - .5) * 220).toFixed(0) + 'px');
      s.style.setProperty('--rise', (55 + Math.random() * 35).toFixed(0) + 'vh');
      s.style.setProperty('--rot', ((Math.random() - .5) * 720).toFixed(0) + 'deg');
      s.innerHTML = '<use href="#cap"/>';
      toss.appendChild(s);
    }
  }

  /* ------------------------------------------------------------------
     WhatsApp share: HD invitation image + message in one action.
     - Phones (Android / iPhone): native share sheet with the image file
       and the message together → pick WhatsApp.
     - Desktop / unsupported browsers: WhatsApp with the message + page
       link; the link preview shows the invitation creative (og:image).
  ------------------------------------------------------------------ */
  const SITE_URL = 'https://izee-invitation.vercel.app'; // update if the live domain changes
  const IMG_URL = 'assets/izee-mba-graduation-invite.jpg';
  const IMG_NAME = 'IZee-MBA-Graduation-Day-2026-Invitation.jpg';
  const pageUrl = /^https?:/.test(location.protocol) ? location.origin + location.pathname : SITE_URL + '/';
  const WA_MESSAGE = [
    '🎓 *MBA Graduation Day 2026*',
    'IZee Business School',
    '',
    'With great joy, the IZee Family invites you to celebrate the MBA Class of 2026 — a milestone of dedication, growth and achievement.',
    '',
    '📅 Thursday, 17 December 2026',
    '📍 South Campus, Jigani, Bengaluru',
    '🌟 Chief Guest: Bhaichung Bhutia',
    '',
    'Your presence will make the day truly special.',
    '',
    'Warm regards,',
    '*Team IZee*',
    '',
    '🔗 ' + pageUrl,
  ].join('\n');

  const toastEl = $('#toast');
  let toastT;
  function toast(msg, ms = 3800) {
    toastEl.textContent = msg; toastEl.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('show'), ms);
  }

  // Pre-load the image so the share sheet opens instantly inside the tap (required by Safari)
  let inviteFile = null;
  if (navigator.canShare && /^https?:/.test(location.protocol)) {
    fetch(IMG_URL).then((r) => r.ok ? r.blob() : null).then((b) => {
      if (b) inviteFile = new File([b], IMG_NAME, { type: 'image/jpeg' });
    }).catch(() => {});
  }
  const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isMobile = matchMedia('(pointer: coarse)').matches || /Android|iPhone|iPad/i.test(navigator.userAgent);

  function openWhatsAppText() {
    const url = (isMobile ? 'https://api.whatsapp.com/send?text=' : 'https://web.whatsapp.com/send?text=') + encodeURIComponent(WA_MESSAGE);
    window.open(url, '_blank', 'noopener');
  }

  async function shareInvite() {
    if (inviteFile && navigator.canShare && navigator.canShare({ files: [inviteFile] })) {
      // WhatsApp on iPhone sometimes drops the caption when an image is shared — keep it on the clipboard as a backup.
      if (isIOS && navigator.clipboard) { try { await navigator.clipboard.writeText(WA_MESSAGE); } catch (e) {} }
      try {
        await navigator.share({ files: [inviteFile], text: WA_MESSAGE, title: 'IZee MBA Graduation Day 2026' });
        if (isIOS) toast('If the message is missing in WhatsApp, just paste it — it is copied for you.');
        return;
      } catch (e) {
        if (e && e.name === 'AbortError') return; // user closed the share sheet
      }
    }
    openWhatsAppText();
    if (!isMobile) toast('WhatsApp opened with the invitation message and link. Use “Download HD invitation” to attach the image too.', 5200);
  }
  $$('[data-share-wa]').forEach((b) => b.addEventListener('click', shareInvite));

  /* ------------------------------------------------------------------
     Background music (original score, assets/audio/graduation-theme.mp3)
     Starts softly when the seal is broken (a user tap, so browsers allow it).
     Web Audio for a gap-free loop; <audio> fallback.
  ------------------------------------------------------------------ */
  const MUSIC_URL = 'assets/audio/graduation-theme.mp3';
  const MUSIC_VOL = 0.5;
  const soundBtn = $('#soundBtn');
  let actx = null, gainNode = null, musicStarted = false, musicOn = false, audioEl = null;

  function setBtn() {
    soundBtn.hidden = false;
    soundBtn.setAttribute('aria-pressed', String(musicOn));
    soundBtn.setAttribute('aria-label', musicOn ? 'Pause background music' : 'Play background music');
  }
  function useAudioEl() {
    if (!audioEl) { audioEl = new Audio(MUSIC_URL); audioEl.loop = true; audioEl.volume = MUSIC_VOL; }
    audioEl.play().catch(() => { musicOn = false; setBtn(); });
  }
  function startMusic() {
    musicOn = true; setBtn();
    if (musicStarted) return resumeMusic();
    musicStarted = true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC || !/^https?:/.test(location.protocol)) return useAudioEl();
    try {
      actx = new AC();
      gainNode = actx.createGain(); gainNode.gain.value = 0; gainNode.connect(actx.destination);
      fetch(MUSIC_URL).then((r) => r.arrayBuffer()).then((ab) => new Promise((res, rej) => actx.decodeAudioData(ab, res, rej)))
        .then((buf) => {
          const src = actx.createBufferSource(); src.buffer = buf; src.loop = true; src.connect(gainNode); src.start();
          if (musicOn) fadeTo(MUSIC_VOL, 2.5); else actx.suspend();
        }).catch(() => { actx = null; if (musicOn) useAudioEl(); });
    } catch (e) { actx = null; useAudioEl(); }
  }
  function fadeTo(v, secs) {
    if (!gainNode) return;
    const t = actx.currentTime;
    gainNode.gain.cancelScheduledValues(t);
    gainNode.gain.setValueAtTime(gainNode.gain.value, t);
    gainNode.gain.linearRampToValueAtTime(v, t + secs);
  }
  function resumeMusic() {
    if (actx) { actx.resume(); fadeTo(MUSIC_VOL, 1.2); } else if (audioEl) audioEl.play().catch(() => {});
  }
  function pauseMusic() {
    if (actx) { fadeTo(0, .5); setTimeout(() => { if (!musicOn && actx) actx.suspend(); }, 550); }
    else if (audioEl) audioEl.pause();
  }
  soundBtn.addEventListener('click', () => {
    musicOn = !musicOn; setBtn();
    if (musicOn) startMusic(); else pauseMusic();
  });
  if (opened) setBtn(); // deep link: show the button, music waits for a tap
  document.addEventListener('visibilitychange', () => {
    if (!musicStarted || !musicOn) return;
    if (document.hidden) { if (actx) actx.suspend(); else if (audioEl) audioEl.pause(); }
    else resumeMusic();
  });
})();
