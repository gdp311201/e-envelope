// Semua isi di bawah adalah contoh fiktif. Ganti dengan data pasangan Anda.
window.INVITATION = {
  title: 'Rina & Dimas',
  date: '2027-03-20T08:00:00+07:00',
  couple: [
    { name: 'Rina Maharani', parents: 'Putri dari Bapak A & Ibu B' },
    { name: 'Dimas Pratama', parents: 'Putra dari Bapak C & Ibu D' }
  ],
  story: [
    { y: '2019', t: 'Bertemu', d: 'Tulis cerita pertama kalian di sini.' },
    { y: '2023', t: 'Bertunangan', d: 'Tulis cerita kedua di sini.' },
    { y: '2027', t: 'Menikah', d: 'Tulis cerita ketiga di sini.' }
  ],
  events: [
    { name: 'Akad nikah', start: '2027-03-20T08:00:00+07:00', end: '2027-03-20T10:00:00+07:00', place: 'Nama gedung atau masjid', address: 'Alamat lengkap', map: 'https://maps.google.com/?q=Monas+Jakarta' },
    { name: 'Resepsi', start: '2027-03-20T11:00:00+07:00', end: '2027-03-20T14:00:00+07:00', place: 'Nama gedung resepsi', address: 'Alamat lengkap', map: 'https://maps.google.com/?q=Monas+Jakarta' }
  ],
  rundown: [['08.00', 'Akad nikah'], ['11.00', 'Resepsi dimulai'], ['12.00', 'Santap siang'], ['14.00', 'Acara selesai']],
  dresscode: { text: 'Warna bumi dan nuansa indigo. Mohon hindari putih.', colors: ['#c8a45e', '#1d2150', '#8a6f4d', '#e8e6f1'] },
  gallery: [],            // isi dengan URL foto; kosong = placeholder
  gifts: [{ bank: 'Nama bank', no: '0000000000', name: 'Nama pemilik rekening' }],
  music: 'assets/music.mp3', // taruh file musik Anda sendiri (berlisensi) di folder assets/
  supabase: { url: '', key: '' } // diisi di tahap backend
};
