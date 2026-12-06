# énvelope landing page

Landing page statis (HTML + CSS + JS, tanpa build step) dengan form konsultasi yang menyimpan data ke Supabase. Frontend di-host di Vercel.

## Struktur
```
index.html          markup halaman
styles.css          desain
app.js              data konten (paket, katalog, FAQ, testimoni) + form
config.js           URL & anon key Supabase
supabase/schema.sql tabel `leads` + Row Level Security
vercel.json         header keamanan + CSP
```

## 1. Supabase
1. Buat project di supabase.com.
2. SQL Editor > jalankan isi `supabase/schema.sql`.
3. Project Settings > API: salin **Project URL** dan **anon/publishable key** ke `config.js`.
4. Lihat data masuk di Table Editor > `leads`.

Anon key memang publik; keamanannya dijaga RLS (anon hanya bisa insert). Jangan pernah memasukkan `service_role` key ke repo.

## 2. GitHub
```bash
git init && git add . && git commit -m "Landing page énvelope"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

## 3. Vercel
Import repo di vercel.com/new. Framework Preset: **Other**, tanpa build command, output directory dikosongkan. Setiap push ke `main` otomatis deploy.

## Mengubah konten
Harga, katalog, FAQ, dan testimoni ada di bagian atas `app.js`. Pembagian seri katalog (kolom terakhir `DESIGNS`) perlu dicocokkan dengan situs asli. Jika domain gambar/API berubah, perbarui CSP di `vercel.json`.

## Template undangan
`templates/royal-songket/` adalah template undangan orisinal. Buka di `/templates/royal-songket/?to=Nama+Tamu`. Panduan lengkap ada di `templates/royal-songket/README.md`.
