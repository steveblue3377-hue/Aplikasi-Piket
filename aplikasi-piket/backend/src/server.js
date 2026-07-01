// backend/src/server.js
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Data Petugas Awal (Sesuai Permintaan Anda)
let petugas = [
  { id: 1, nama: 'Ahmad', urutan: 1, aktif: true },
  { id: 2, nama: 'Budi', urutan: 2, aktif: true },
  { id: 3, nama: 'Candra', urutan: 3, aktif: true },
  { id: 4, nama: 'Dedi', urutan: 4, aktif: true },
  { id: 5, nama: 'Eko', urutan: 5, aktif: true }
];

// Endpoint untuk menghitung jadwal otomatis (Round Robin)
app.post('/api/generate-jadwal', (req, res) => {
  const { tanggalMulai } = req.body;
  let tanggalAwal = new Date(tanggalMulai || '2026-07-06');
  let hasilJadwal = [];
  let indexPetugas = 0;

  // Lakukan perulangan untuk membuat jadwal selama 30 hari ke depan (bisa ditambah jadi 1 tahun)
  for (let i = 0; i < 30; i++) {
    let tanggalSakarang = new Date(tanggalAwal);
    tanggalSakarang.setDate(tanggalAwal.getDate() + i);
    
    let hari = tanggalSakarang.getDay(); // 0 = Minggu, 1 = Senin, dst.

    // ATURAN HARI: Hanya berjalan Senin (1), Selasa (2), Rabu (3), Kamis (4), Jumat (5)
    // Lewati hari Sabtu (6) dan Minggu (0)
    if (hari !== 0 && hari !== 6) {
      let orangPiket = petugas[indexPetugas];
      
      hasilJadwal.push({
        tanggal: tanggalSakarang.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
        nama: orangPiket.nama
      });

      // Putar urutan petugas (Round Robin)
      indexPetugas = (indexPetugas + 1) % petugas.length;
    }
  }

  res.json({ success: true, data: hasilJadwal });
});

// Jalankan server di port 5000
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server Backend aktif di port ${PORT}`));