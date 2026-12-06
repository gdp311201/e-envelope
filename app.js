(() => {
  const C = window.ENVELOPE_CONFIG || {};
  const $ = s => document.querySelector(s);
  const rp = n => 'Rp ' + n.toLocaleString('id-ID');
  const S3 = 'https://s3.envelope.id/wp/uploads/';

  const TESTI = [
    ['Ritha & Je', 'Aether Blue', 'Tampilannya unik dan menarik, bikin susah buat skip. Nggak nyesel pilih envelope.'],
    ['Rosy & Ferry', 'Arcana', 'Teman-teman merasa undangannya beda dari yang pernah ada.'],
    ['Nanda & Gilang', 'Roseline', 'Tampilan 3D interaktifnya terasa premium dan story-nya bagus untuk dibagikan.'],
    ['Wibi & Feti', 'Arcana', 'Tamu sampai tanya bikinnya di mana. Adminnya juga fast respon.'],
    ['Ardian & Ahsanah', 'Arcana', 'Semua yang menerima bilang undangannya cantik.'],
    ['Dhirta & Gres', 'Harmony', 'Unik dibanding undangan digital lain, bisa berbentuk 3D seperti pelaminan.'],
    ['Richard & Yolan', 'Roseline', 'Tim envelope profesional dan memenuhi kebutuhan kami.']
  ];
  const PLANS = [
    { n: 'Essential', old: 350000, now: 295000, d: 'Semua yang Anda butuhkan untuk undangan yang berkesan.', id: 'essential', f: ['Unlimited guests', 'Bebas pilih desain', 'Maps', 'Countdown timer', 'Add to calendar', 'RSVP & wishes', 'Musik latar custom', '10 galeri foto', 'Wedding gift', 'Smart dashboard', 'Tools sebar undangan', 'Masa aktif 1 tahun'] },
    { n: 'Premium', old: 500000, now: 375000, best: 1, d: 'Lebih hidup dan ekspresif dengan sentuhan personal.', id: 'premium', f: ['Semua dari Essential', '+10 galeri foto (total 20)', 'Galeri video', 'Video background', 'Love story', 'Dresscode', 'Personalized loading screen', 'Wedding frame (link)', 'Editorial support', 'Masa aktif selamanya'] },
    { n: 'Royal', old: 950000, now: 700000, d: 'Fitur lengkap dan fleksibel, menyesuaikan kebutuhan acara.', id: 'royal', f: ['Semua dari Premium', '+20 galeri foto (total 40)', 'Rundown', 'Sesi acara', 'Advanced RSVP', 'Acara tambahan (maks 2)', 'Wedding frame (link + frame)', 'Split undangan', 'Official WA Blast (150 kuota)', 'Personal WA Blast (unlimited)', 'Masa aktif selamanya'] }
  ];
  const ADDONS = [['Advanced RSVP', 'Rp 75.000'], ['Dresscode', 'Rp 20.000'], ['Edit foto custom', 'Rp 75.000'], ['Editorial support', 'Rp 50.000'], ['Galeri video', 'Rp 15.000'], ['Wedding frame (link)', 'Rp 20.000'], ['Wedding frame (link + frame)', 'Rp 75.000'], ['Love story', 'Rp 20.000'], ['Masa aktif selamanya', 'Rp 50.000'], ['Personalized loading screen', 'Rp 30.000'], ['Rundown acara', 'Rp 50.000'], ['Sesi acara', 'Rp 30.000'], ['Split undangan', 'Rp 150.000'], ['Video background', 'Rp 50.000'], ['Personal WA Blast (unlimited)', 'Rp 200.000'], ['Official WA Blast', 'Rp 1.000 / pesan'], ['Tambah acara', 'Rp 20.000 / acara'], ['Tambah foto galeri', 'Rp 2.000 / foto']];
  // TODO: verifikasi pembagian seri di envelope.id (kolom `series`).
  const DESIGNS = [
    ['Sunny', 'Vibrant • Outdoor • Cheerful', 'New', '2026/03/thumbnail_mockup_sunny', 'sunny', 'immersive'],
    ['Harmony', 'Elegant • Warm • Rustic', 'Best seller', '2026/03/thumbnail_mockup_harmony', 'harmony', 'immersive'],
    ['Arcana', 'Nature • Lush • Dreamy', 'Best seller', '2026/03/thumbnail_mockup_arcana', 'arcana', 'immersive'],
    ['Paradise', 'Dreamy • Coastal • Soft', '', '2026/03/thumbnail_mockup_paradise', 'paradise', 'immersive'],
    ['Sienna', 'Majestic • Classic • Timeless', '', '2026/03/thumbnail_mockup_sienna', 'sienna', 'immersive'],
    ['Roseline', 'Romantic • Blush • Soft', '', '2026/03/thumbnail_mockup_roseline', 'roseline', 'immersive'],
    ['Aether Blue', 'Fresh • Airy • Breezy', '', '2026/03/thumbnail_mockup_aeblue', 'aether-blue', 'immersive'],
    ['Aether Red', 'Romantic • Bold • Passionate', 'New', '2026/03/thumbnail_mockup_aered', 'aether-red', 'immersive'],
    ['Royal Songket', 'Indigo • Emas • Tenun', 'New', null, '/templates/royal-songket/?to=Tamu+Undangan', 'elegant'],
    ['Elixir', '', 'New', '2026/03/thumb_mockup_elixir-2', 'elixir-royal', 'elegant'],
    ['Heritage', '', 'New', '2026/03/thumb_mockup_heritage', 'heritage-royal', 'elegant'],
    ['Velvet', '', 'New', '2026/04/thumb_mockup_velvet', 'velvet-royal', 'elegant'],
    ['Sora', '', 'New', '2026/04/thumb_mockup_sora', 'sora-royal', 'elegant'],
    ['Zen', '', 'New', '2026/04/thumb_mockup_zen', 'zen-royal', 'elegant']
  ];
  const FAQ = [
    ['Bagaimana cara order?', 'Chat admin, atau pilih paket yang diinginkan lalu ikuti langkah-langkah yang tersedia.'],
    ['Berapa lama proses pembuatan undangan?', 'Undangan langsung jadi dan siap sebar setelah Anda melengkapi data, tanpa menunggu antrean.'],
    ['Apakah ada batas revisi?', 'Tidak ada batasan revisi untuk template desain yang tersedia. Anda bebas mengedit kapan saja selama akun masih aktif.'],
    ['Apakah bisa ganti musik sesuai request?', 'Ya, musik latar bisa diubah sesuai keinginan.'],
    ['Apakah bisa request edit di luar desain?', 'Layanan Editorial Support membantu perubahan minor di luar template, seperti gaya teks dan penambahan informasi.'],
    ['Apakah foto mempelai di Immersive Series bisa diganti?', 'Ya. Siapkan foto berdua berdampingan full badan, latarnya disesuaikan otomatis dengan template. Gratis 10 kuota ubah foto, tambahan Rp5.000 per foto.'],
    ['Apakah saya akan dibantu selama proses pembuatan?', 'Ya, tim profesional énvelope akan mendampingi. Hubungi CS kapan pun Anda butuh bantuan.'],
    ['Apakah bisa custom desain?', 'Bisa. Hubungi admin untuk konsultasi desain undangan custom.'],
    ['Kapan saya bisa menghubungi énvelope?', 'Senin–Sabtu, 09.00–17.00 WIB. Order bisa dilakukan 24/7.']
  ];

  $('#quotes').innerHTML = TESTI.map(([n, d, q]) => {
    const slug = n.toLowerCase().replace(' & ', '-');
    return `<figure><img loading="lazy" alt="Foto ${n}" src="https://wp.envelope.id/wp-content/uploads/2025/12/${slug}-thumbnail.webp"><div><blockquote>${q}</blockquote><figcaption>${n}, desain ${d}</figcaption></div></figure>`;
  }).join('');
  $('#reactions').innerHTML = Array.from({ length: 12 }, (_, i) => `<img loading="lazy" alt="Reaksi tamu ${i + 1}" src="${S3}2026/03/guest_reaction_${i + 1}.webp">`).join('');

  $('#pk').innerHTML = PLANS.map(p => `<article class="plan${p.best ? ' best' : ''}"><span class="tag">${p.best ? 'Best value' : ''}</span><h3>${p.n}</h3><p>${p.d}</p><div class="price"><s>${rp(p.old)}</s><b>${rp(p.now)}</b></div><ul>${p.f.map(x => `<li>${x}</li>`).join('')}</ul><a class="btn${p.best ? '' : ' ghost'}" href="https://app.envelope.id/checkout?package=${p.id}">Pilih ${p.n}</a></article>`).join('');
  $('#ad').innerHTML = `<ul class="addons">${ADDONS.map(([n, p]) => `<li><span>${n}</span><span>${p}</span></li>`).join('')}</ul>`;

  DESIGNS.forEach(([n, tags, badge, img, demo, series]) => {
    $('#cat-' + series).insertAdjacentHTML('beforeend', `<div class="design"><div class="ph">${img ? `<img loading="lazy" alt="Desain ${n}" src="${S3}${img}.webp">` : ''}${badge ? `<span class="badge">${badge}</span>` : ''}</div><b>${n}</b>${tags ? `<small>${tags}</small>` : ''}<a href="${demo[0] === '/' ? demo : `https://${demo}-demo.envelope.id/`}">Preview ${n}</a></div>`);
  });

  $('#faq-list').innerHTML = FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('');

  document.querySelectorAll('[data-tabs]').forEach(root => {
    const b = [...root.querySelectorAll('[role=tab]')], p = [...root.querySelectorAll('[role=tabpanel]')];
    b.forEach((x, i) => x.addEventListener('click', () => b.forEach((y, j) => { y.setAttribute('aria-selected', i === j); p[j].hidden = i !== j; })));
  });

  const menu = document.querySelector('.menu'), links = $('#links');
  menu.addEventListener('click', () => { const o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); menu.setAttribute('aria-expanded', false); } });

  const f = $('#lead'), st = $('#lead-status');
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    if (d.website) return; // honeypot
    const wa = d.whatsapp.replace(/[^\d+]/g, '');
    if (d.name.trim().length < 2) { st.textContent = 'Isi nama Anda terlebih dahulu.'; return; }
    if (!/^\+?\d{9,15}$/.test(wa)) { st.textContent = 'Nomor WhatsApp belum valid. Gunakan 9–15 digit.'; return; }
    const btn = f.querySelector('button'); btn.disabled = true; st.textContent = 'Mengirim…';
    const row = { name: d.name.trim(), whatsapp: wa, event_date: d.event_date || null, package: d.package, message: d.message.trim() || null };
    try {
      if (!C.SUPABASE_URL || !C.SUPABASE_ANON_KEY) throw new Error('config');
      const r = await fetch(C.SUPABASE_URL + '/rest/v1/leads', {
        method: 'POST',
        headers: { apikey: C.SUPABASE_ANON_KEY, Authorization: 'Bearer ' + C.SUPABASE_ANON_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(row)
      });
      if (!r.ok) throw new Error(r.status);
      f.reset();
      st.textContent = 'Terkirim. Tim kami akan menghubungi Anda lewat WhatsApp di jam operasional (Senin–Sabtu, 09.00–17.00 WIB).';
    } catch (err) {
      const t = encodeURIComponent('Halo énvelope, saya ' + row.name + ' ingin konsultasi undangan.');
      st.innerHTML = `Permintaan belum terkirim. <a href="https://wa.me/${C.WHATSAPP || '6282211225002'}?text=${t}">Chat lewat WhatsApp</a>.`;
    } finally { btn.disabled = false; }
  });
})();
