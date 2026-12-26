# Audit DevVault 1.0.0-rc.1

Pengujian lokal memakai Windows, Node.js 22.18.0, pnpm 10.19.0, Vite 8.4.6 dan Chromium melalui Playwright. Ruang lingkup mencakup hasil produksi, impor rute langsung, katalog, preferensi, kontrol utama dan pemeriksaan visual. Ini merupakan audit internal.

## Temuan dan perbaikan

| Prioritas | Temuan                                                                                                                                  | Perbaikan dan bukti                                                                                         |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Tinggi    | Web Worker gagal saat memuat dependensi konversi satuan yang mengacu pada global Node. Tes unit Node tidak mendeteksinya.               | Petakan global ke globalThis, pisahkan pemuatan modul dan uji ulang semua slug di Chromium.                 |
| Tinggi    | Build gagal mengimpor subset font yang tidak diekspor paket.                                                                            | Gunakan index.css resmi dari paket lokal. Build klien dan server berhasil.                                  |
| Sedang    | Versi TypeScript awal di luar rentang dukungan linter, pemanggilan locale pada durasi tidak cocok dan tipe baris tabel belum diketahui. | Pilih TypeScript 6.0, gunakan reconfigure dan tetapkan tipe string[] untuk baris. Typecheck dan lint lulus. |
| Sedang    | Tab saling menimpa pada 375 px meski lebar badan halaman lulus tes.                                                                     | Ganti tab dengan pilihan ringkas, periksa ulang gambar ponsel dan uji perubahan filter.                     |
| Rendah    | Nomor baris editor tidak sejajar dengan isi.                                                                                            | Samakan tinggi baris dan periksa ulang JSON Formatter.                                                      |
| Rendah    | Data uji tabel kurang satu tanda kurung siku.                                                                                           | Koreksi contoh valid dan uji pengurutan tabel.                                                              |

## Verifikasi server pengembangan

Pemuatan pertama pekerja sempat membuat Vite mengoptimalkan dependensi ketika editor sudah terbuka. Dependensi pekerja kini didaftarkan lebih awal untuk mencegah editor dimuat ulang. Pencarian juga sempat mengutamakan CSS Unit Converter dibanding Unit Converter. Nama atau slug yang sama persis kini muncul lebih dulu. Pengujian mencakup 96 nama katalog. JSON Formatter, Unit Converter dan JavaScript Formatter diuji melalui pencarian di server pengembangan.

## Bukti lokal

- pnpm build menghasilkan dist/client dan dist/server.
- pnpm typecheck, pnpm lint dan pnpm format lulus.
- pnpm test menghasilkan 142 tes lulus. Cakupan fungsi pemrosesan di src/fitur mencapai 285 dari 288 baris (98,95%) dan 283 dari 299 cabang (94,64%).
- pnpm e2e menghasilkan 106 tes lulus, termasuk 96 sesi alat dengan contoh atau keluaran otomatis. Setiap tes alat memeriksa error JavaScript, konsol, tampilan hasil dan, jika ada, dimensi gambar.
- Skenario tambahan mencakup pencarian keyboard, favorit, salin, reset, unggah dan unduh JSON, data invalid, kategori, pengaturan, impor dan ekspor, draf, 404, cron, serta pemuatan ulang JSON dalam mode luring.
- Pemeriksaan axe pada dashboard terang, dashboard gelap dan pengaturan tidak melaporkan pelanggaran untuk aturan yang dijalankan. Lebar yang diuji 375, 768, 1024 dan 1440 piksel. Sebelas tangkapan layar aplikasi tersedia di [docs/screenshot](docs/screenshot).

## Batas pemeriksaan

Tes contoh memastikan keluaran tersedia. Hanya sebagian transformasi memiliki asersi hasil eksak. Belum ada pengujian Safari, Firefox, pembaca layar atau perangkat fisik. Cakupan baris tidak mengukur jaminan akurasi setiap konversi. Akses luring bergantung pada cache untuk URL dan modul yang telah dimuat. Vite memperingatkan ukuran bundel editor sekitar 625 kB sebelum gzip. Editor dimuat saat diperlukan. Pengolahan gambar tetap dibatasi memori perangkat. Lihat [panduan pengguna](docs/PANDUAN-PENGGUNA.md) untuk batas format dan presisi.
