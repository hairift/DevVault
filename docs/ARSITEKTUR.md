# Arsitektur

TanStack Start merender shell HTML dan rute dari src/routes. Pembuatan router terjadi per permintaan. React mengambil alih setelah hidrasi. Komponen Bingkai menyediakan konteks preferensi dan sebuah QueryClient per instans. Query hanya memuat catatan versi statis. Tidak ada endpoint pemrosesan input.

## Dari rute menuju hasil

1. Loader detail memeriksa slug terhadap src/fitur/daftar.ts. Nomor alat stabil menjadi kunci preferensi.
2. Meja mengambil opsi dan contoh dari opsi.ts. Pergantian alat mengganti instans editor. CodeMirror dimuat setelah hidrasi.
3. Perubahan dijeda 180 ms. Teks dikirim ke pekerja.ts yang memanggil proses.ts. Pekerja dihentikan saat pekerjaan dibatalkan atau melewati batas. Batas waktu regex dua detik dan alat teks lain dua belas detik.
4. Gambar menggunakan Image dan Canvas pada browser. DOMPurify membersihkan Markdown dan masukan XML SVG sebelum pratinjau. Gambar tampil lewat elemen img. Kode sumber ditampilkan sebagai teks. Tabel CSV memakai TanStack Table.
5. Tombol salin dan unduh memakai API browser. Object URL sementara dilepas setelah pemakaian.

## Penyimpanan

Penyimpanan menerima implementasi Storage agar bisa diuji terpisah. Zod memvalidasi struktur preferensi. Kunci devvault berisi preferensi dan hitungan, sedangkan dv-draf- diikuti slug menyimpan masukan teks jika diizinkan. Impor tidak mengaktifkan draf. Service worker produksi memakai jaringan terlebih dahulu lalu cache URL halaman dan aset lokal yang sudah dimuat tanpa parameter. Draf tidak menjadi bagian dari URL.

## Batas kepercayaan

Profil browser yang sama dapat membaca draf. Hapus draf saat berbagi perangkat. Jangan membuka hasil unduhan dari sumber tak dikenal tanpa memeriksanya terlebih dahulu. Untuk masukan besar, pembuatan pratinjau dan decoding gambar masih memakai sumber daya perangkat pengguna.
