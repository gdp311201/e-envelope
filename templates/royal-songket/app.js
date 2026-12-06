(() => {
  const I = window.INVITATION, S = I.supabase || {};
  const $ = s => document.querySelector(s);
  const el = (t, c, txt) => { const e = document.createElement(t); if (c) e.className = c; if (txt != null) e.textContent = txt; return e; };
  const fmt = (d, o) => new Intl.DateTimeFormat('id-ID', { timeZone: 'Asia/Jakarta', ...o }).format(new Date(d));

  document.title = 'Undangan ' + I.title;
  ['c-title', 'h-title', 'f-title'].forEach(id => $('#' + id).textContent = I.title);
  $('#h-date').textContent = fmt(I.date, { dateStyle: 'full' });
  const to = new URLSearchParams(location.search).get('to');
  if (to) $('#guest').textContent = to.slice(0, 80);

  I.couple.forEach(c => { const d = el('div'); d.append(el('h3', '', c.name), el('p', '', c.parents)); $('#couple-list').append(d); });
  I.story.forEach(s => { const li = el('li'); li.append(el('b', '', s.y + ' · ' + s.t), el('p', '', s.d)); $('#story-list').append(li); });

  const ics = e => 'data:text/calendar;charset=utf8,' + encodeURIComponent(['BEGIN:VCALENDAR', 'VERSION:2.0', 'BEGIN:VEVENT', 'DTSTART:' + new Date(e.start).toISOString().replace(/[-:]|\.\d{3}/g, ''), 'DTEND:' + new Date(e.end).toISOString().replace(/[-:]|\.\d{3}/g, ''), 'SUMMARY:' + e.name + ' ' + I.title, 'LOCATION:' + e.place + ', ' + e.address, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'));
  I.events.forEach(e => {
    const d = el('div', 'ev'), a = el('div', 'acts');
    const m = el('a', 'btn alt', 'Buka peta'); m.href = e.map; m.target = '_blank'; m.rel = 'noopener';
    const c = el('a', 'btn alt', 'Simpan ke kalender'); c.href = ics(e); c.download = e.name + '.ics';
    a.append(m, c);
    d.append(el('h3', '', e.name), el('p', '', fmt(e.start, { dateStyle: 'full', timeStyle: 'short' }) + ' WIB'), el('p', '', e.place + ', ' + e.address), a);
    $('#event-list').append(d);
  });

  I.rundown.forEach(([t, n]) => $('#rundown-list').append(el('dt', '', t), el('dd', '', n)));
  $('#dress-text').textContent = I.dresscode.text;
  I.dresscode.colors.forEach(c => { const s = el('span'); s.style.background = c; $('#dress-colors').append(s); });

  const ph = i => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3 4"><rect width="3" height="4" fill="${['#1d2150', '#2a2f6b', '#3a3170', '#262a5e', '#31386f', '#241f55'][i % 6]}"/><path d="M1.5 1.2 2.3 2 1.5 2.8.7 2Z" fill="none" stroke="#c8a45e" stroke-width=".04"/></svg>`);
  const photos = I.gallery.length ? I.gallery : Array.from({ length: 6 }, (_, i) => ph(i));
  const lb = $('#lightbox');
  photos.forEach((src, i) => {
    const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Perbesar foto ' + (i + 1));
    const im = el('img'); im.src = src; im.alt = 'Foto ' + (i + 1); im.loading = 'lazy';
    b.append(im); b.addEventListener('click', () => { lb.querySelector('img').src = src; lb.showModal(); });
    $('#gallery-list').append(b);
  });
  $('#lb-close').addEventListener('click', () => lb.close());
  lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });

  I.gifts.forEach(g => {
    const d = el('div', 'gift'), t = el('div');
    t.append(el('p', '', g.bank + ' · a.n. ' + g.name), el('strong', '', g.no));
    const b = el('button', 'btn alt', 'Salin nomor'); b.type = 'button';
    b.addEventListener('click', async () => { try { await navigator.clipboard.writeText(g.no); b.textContent = 'Tersalin'; } catch { b.textContent = 'Salin manual'; } setTimeout(() => b.textContent = 'Salin nomor', 2000); });
    d.append(t, b); $('#gift-list').append(d);
  });

  const count = $('#count'), target = new Date(I.date).getTime();
  const tick = () => {
    const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    if (!s) { count.textContent = 'Hari bahagia telah tiba'; return; }
    count.replaceChildren(...[['Hari', s / 86400], ['Jam', s % 86400 / 3600], ['Menit', s % 3600 / 60], ['Detik', s % 60]].map(([l, v]) => { const d = el('div'); d.append(el('b', '', String(Math.floor(v)).padStart(2, '0')), el('small', '', l)); return d; }));
  };
  tick(); setInterval(tick, 1000);

  // Musik
  const audio = new Audio(I.music); audio.loop = true;
  const mb = $('#music');
  audio.addEventListener('canplay', () => { mb.hidden = false; }, { once: true });
  mb.addEventListener('click', () => {
    if (audio.paused) audio.play().catch(() => {}); else audio.pause();
  });
  audio.addEventListener('play', () => { mb.textContent = 'Musik: nyala'; mb.setAttribute('aria-pressed', 'true'); });
  audio.addEventListener('pause', () => { mb.textContent = 'Musik: mati'; mb.setAttribute('aria-pressed', 'false'); });

  // Cover
  $('#open').addEventListener('click', () => {
    const c = $('#cover'); c.classList.add('open'); document.body.classList.remove('locked');
    audio.play().catch(() => {});
    setTimeout(() => c.classList.add('done'), 1800);
  });

  // RSVP: pakai Supabase bila dikonfigurasi, jika tidak simpan di localStorage (hanya demo).
  const live = S.url && S.key;
  const H = { apikey: S.key, Authorization: 'Bearer ' + S.key, 'Content-Type': 'application/json' };
  const local = { get: () => { try { return JSON.parse(localStorage.getItem('rsvps') || '[]'); } catch { return []; } }, set: v => { try { localStorage.setItem('rsvps', JSON.stringify(v)); } catch {} } };
  const api = {
    async save(r) {
      if (live) { const x = await fetch(S.url + '/rest/v1/rsvps', { method: 'POST', headers: { ...H, Prefer: 'return=minimal' }, body: JSON.stringify(r) }); if (!x.ok) throw new Error(x.status); return; }
      local.set([{ ...r, created_at: new Date().toISOString() }, ...local.get()]);
    },
    async list() {
      if (live) { const x = await fetch(S.url + '/rest/v1/rsvps?select=name,message,created_at&message=not.is.null&order=created_at.desc&limit=50', { headers: H }); return x.ok ? x.json() : []; }
      return local.get().filter(r => r.message);
    }
  };
  const renderWishes = async () => {
    const rows = await api.list().catch(() => []);
    $('#wishes').replaceChildren(...rows.map(r => { const d = el('div'); d.append(el('b', '', r.name), el('p', '', r.message)); return d; }));
  };
  renderWishes();

  const f = $('#rsvp-form'), st = $('#rsvp-status');
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    if (d.website) return;
    if (d.name.trim().length < 2) { st.textContent = 'Isi nama Anda terlebih dahulu.'; return; }
    const btn = f.querySelector('button'); btn.disabled = true; st.textContent = 'Mengirim…';
    try {
      await api.save({ name: d.name.trim(), attendance: d.attendance, guests: Math.min(10, Math.max(1, +d.guests || 1)), message: d.message.trim() || null });
      f.reset(); st.textContent = 'Terima kasih, konfirmasi Anda sudah tercatat.'; renderWishes();
    } catch { st.textContent = 'Konfirmasi belum terkirim. Coba lagi sebentar lagi.'; }
    finally { btn.disabled = false; }
  });
})();
