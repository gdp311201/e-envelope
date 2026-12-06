# Template: royal-songket

Template undangan orisinal (bukan salinan desain mana pun) bertema tenun songket: kain berpola yang terbelah saat tamu menekan "Buka undangan".

Letakkan folder ini di `templates/royal-songket/` pada repo. Akses: `https://<domain>/templates/royal-songket/?to=Nama+Tamu`.

Edit data di `invitation.config.js`. Taruh musik berlisensi milik Anda di `assets/music.mp3` (tombol musik muncul otomatis bila file ada).

Fitur: cover dengan nama tamu dari `?to=`, countdown, mempelai, kisah, acara dengan peta dan tombol simpan kalender (.ics), rundown, dresscode, galeri dengan lightbox, RSVP dan ucapan, amplop digital dengan salin nomor rekening, kontrol musik.

RSVP sementara disimpan di localStorage browser (hanya untuk demo). Tahap backend: buat tabel `rsvps` di Supabase, lalu isi `supabase.url` dan `supabase.key` di config.
