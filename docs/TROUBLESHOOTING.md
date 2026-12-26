# Pemecahan masalah

| Gejala                             | Langkah pemeriksaan                                                                                                      |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| pnpm gagal memasang paket          | Periksa versi Node dan pnpm, koneksi registry, lalu coba instalasi dengan lockfile.                                      |
| Rute baru belum dikenali           | Jalankan pnpm dev atau pnpm build untuk memperbarui pohon rute.                                                          |
| Port preview terkunci              | Hentikan proses preview proyek yang lama sebelum menjalankan preview baru.                                               |
| Clipboard atau UUID tidak tersedia | Gunakan localhost atau HTTPS. Izinkan akses clipboard bila diminta.                                                      |
| Preferensi hilang                  | Periksa mode privat, izin penyimpanan situs dan asal URL termasuk port. Impor cadangan jika tersedia.                    |
| Pemroses melewati batas waktu      | Kurangi ukuran data, sederhanakan regex, lalu ulangi.                                                                    |
| Akses luring gagal                 | Buka alamat produksi yang sama saat terhubung. Muat ulang dan jalankan alat sekali agar modul yang diperlukan tersimpan. |
| Halaman lama setelah pembaruan     | Ekspor preferensi dan salin draf sebelum menghapus data situs. Buka ulang saat tersambung.                               |
| Gambar gagal dibaca                | Periksa jenis, ukuran dan dukungan decoder browser. SVG perlu elemen svg yang valid dan dimensi.                         |
