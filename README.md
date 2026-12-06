# Elixir Invitation

Template undangan pernikahan digital statis (HTML + CSS + JS vanilla), dibangun ulang dari demo Elixir (Royal). Tanpa WordPress, Elementor, atau jQuery.

## Jalankan lokal

```bash
npx serve .          # atau: python3 -m http.server
```

## Deploy ke GitHub Pages

Settings → Pages → Deploy from branch → `main` / root.

## Yang perlu diisi

| Apa | Di mana |
|---|---|
| Tanggal, jam, lokasi, sesi, endpoint RSVP | `CONFIG` di `js/main.js` |
| Nama, teks, rekening bank | `index.html` |
| Foto: `cover`, `hansen`, `kezia`, `g1`–`g5` (.jpg) | `assets/img/` |
| Lagu | `assets/audio/song.mp3` |

Parameter URL: `?to=Nama+Tamu` mengisi nama tamu di cover, `?s=2` mengganti jam sesi.

RSVP: isi `rsvpEndpoint` dengan URL Formspree atau Google Apps Script. Kalau kosong, data hanya disimpan di localStorage (mode demo).

## Perbaikan dibanding versi asli

| Area | Asli | Sekarang |
|---|---|---|
| Ukuran | HTML 369 KB, 38 script, 15 stylesheet | 3 file, tanpa framework, tanpa jQuery |
| Font | ±70 varian font dimuat (Metropolis 18, Roboto 18, Roboto Slab 18, Cormorant 18, dll.) | 3 keluarga, 8 varian total, `display=swap` |
| Preloader | Menahan halaman min. 4,5 dtk setelah load | Dihapus. Cover gate jadi satu-satunya momen pembuka |
| Scroll | `scroll-snap` mandatory + `overflow-y:scroll` bersarang + hack Safari | Scroll normal, `scroll-behavior:smooth` |
| Heading | Semua `<h2>`, paragraf panjang di dalam heading | `h1` → `h2` → `h3`, paragraf di `<p>` |
| Aksesibilitas | Tanpa `prefers-reduced-motion`, alt kosong, dialog tanpa fokus | Reduced-motion, alt deskriptif, `<dialog>` native, `aria-*` pada toggle, `:focus-visible` |
| Tanggal | 11 April di meta/live, 18 April di event | Satu sumber (`CONFIG`) untuk countdown dan kalender; meta di HTML disamakan manual |
| Kalender | Hanya tanggal, tanpa jam dan lokasi | Jam mulai/selesai dan lokasi terisi |
| RSVP | Dua field kehadiran (radio + select) | Satu radio group, validasi native, state kirim/gagal |
| Copy rekening | Tanpa feedback | Toast + fallback `execCommand` |
| Musik | YouTube iframe API | `<audio>` lokal + tombol play/pause yang bisa diakses |
| Dependensi | `lottie-player@latest` dari unpkg | Tidak ada. Hanya Google Fonts |
| Scroll lock | `document.body.style.overflow` inline, macet kalau JS gagal | Class `is-locked`; tanpa JS cover disembunyikan |
| XSS | – | Wishes dirender dengan `textContent` |

## Belum ada (ide lanjutan)

- Section Wedding Frame dan video YouTube
- Backend wishes bersama (sekarang per-browser). Opsi: Supabase atau Google Sheets
- Font asli (Belgan Aesthetic, Antura Script, Ganthe) belum disertakan karena lisensinya tidak jelas. Ganti `--script` / `--display` di `style.css` bila punya lisensi
- Bahasa ganda (ID/EN)
