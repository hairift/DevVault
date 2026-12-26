# Menggunakan DevVault

Buka dashboard dan pilih alat melalui pencarian, sematan, atau kategori. Tekan Ctrl/Cmd + K untuk mencari dan Ctrl/Cmd + B untuk meringkas sidebar. Tanda bintang menambah favorit. Gunakan Atur untuk memilih sematan. Tab Sering dipakai menghitung pembukaan halaman alat di profil browser ini.

Pada halaman alat, pilih Contoh atau masukkan data sendiri. Perubahan menghasilkan keluaran setelah jeda singkat. Proses menjalankan ulang operasi. Gunakan Reset untuk mengembalikan opsi. Salin menyalin teks atau data URL gambar. Unduh menyimpan hasil. Markdown mengekspor HTML yang telah dibersihkan.

## Batas dan data lokal

Teks dibatasi 500.000 unit UTF-16, berkas teks biasa 500 KB, gambar sumber 10 MB dan data URL unggahan 15 MB. Editor teks sederhana mengambil alih untuk masukan di atas 100.000 karakter. Hasil teks maksimum dua juta karakter. Canvas dibatasi 24 megapiksel. Enkode ulang gambar dapat mengubah kualitas dan menghilangkan metadata.

JSON menggunakan angka JavaScript. Kirim bilangan bulat di luar presisi aman sebagai string. Kunci JSON berulang mengikuti nilai terakhir. YAML dapat kehilangan komentar dan penanda tipe. XML dapat mengubah urutan elemen dan representasi atribut. CSV dapat meratakan tipe data dan memberi awalan pada nilai yang menyerupai rumus. Simpan salinan asli bila data harus dipertahankan.

Draf hanya menyimpan masukan utama teks setelah diaktifkan di Pengaturan. Mematikan draf menghentikan penulisan berikutnya. Gunakan Hapus draf untuk menghapus data lama. Ekspor preferensi menyertakan statistik. Impor mengganti preferensi setelah konfirmasi. Hapus data situs untuk mengosongkan cache luring.

## JSON & Data

Gunakan objek JSON atau contoh bawaan. Validator skema memakai draft 7. Untuk CSV gunakan array objek atau tabel dengan header. Untuk XML gunakan elemen akar tunggal.

| Alat                  | Penggunaan                                | Jalur                          |
| --------------------- | ----------------------------------------- | ------------------------------ |
| JSON Formatter        | Rapikan dan validasi struktur JSON.       | `/tools/json-formatter`        |
| JSON Validator        | Temukan kesalahan sintaks JSON.           | `/tools/json-validator`        |
| JSON Minifier         | Padatkan JSON tanpa spasi tambahan.       | `/tools/json-minifier`         |
| JSON Tree Viewer      | Telusuri objek dan array bertingkat.      | `/tools/json-tree-viewer`      |
| JSON to CSV           | Ubah daftar objek menjadi tabel CSV.      | `/tools/json-to-csv`           |
| CSV to JSON           | Gunakan baris pertama sebagai nama kolom. | `/tools/csv-to-json`           |
| JSON to YAML          | Konversi data JSON ke dokumen YAML.       | `/tools/json-to-yaml`          |
| YAML to JSON          | Baca dokumen YAML sebagai JSON.           | `/tools/yaml-to-json`          |
| JSON to XML           | Bentuk elemen XML dari properti objek.    | `/tools/json-to-xml`           |
| XML to JSON           | Baca elemen, atribut dan teks XML.        | `/tools/xml-to-json`           |
| JSON Diff             | Bandingkan isi dua dokumen JSON.          | `/tools/json-diff`             |
| JSON Escape           | Siapkan JSON sebagai string.              | `/tools/json-escape`           |
| JSON Unescape         | Pulihkan JSON dari string ber-escape.     | `/tools/json-unescape`         |
| JSON to TypeScript    | Turunkan tipe dari contoh data.           | `/tools/json-to-typescript`    |
| JSON Schema Validator | Cek data dengan skema draft 7.            | `/tools/json-schema-validator` |

## Teks

Masukkan teks beberapa baris. Cari dan ganti bekerja secara literal. Konversi huruf memakai pilihan gaya. Generator paragraf dapat dipakai tanpa masukan.

| Alat                   | Penggunaan                                 | Jalur                           |
| ---------------------- | ------------------------------------------ | ------------------------------- |
| Word Counter           | Hitung kata dalam teks.                    | `/tools/word-counter`           |
| Character Counter      | Hitung grafem termasuk emoji.              | `/tools/character-counter`      |
| Case Converter         | Ganti kapitalisasi dan gaya penamaan.      | `/tools/case-converter`         |
| Remove Duplicate Lines | Pertahankan kemunculan pertama tiap baris. | `/tools/remove-duplicate-lines` |
| Remove Empty Lines     | Buang baris kosong dan spasi saja.         | `/tools/remove-empty-lines`     |
| Sort Lines             | Urutkan baris secara alfabetis.            | `/tools/sort-lines`             |
| Reverse Text           | Balik urutan karakter utuh.                | `/tools/reverse-text`           |
| Text Repeater          | Ulangi teks dengan pemisah baris.          | `/tools/text-repeater`          |
| Find and Replace       | Ganti semua kemunculan teks literal.       | `/tools/find-and-replace`       |
| Whitespace Remover     | Buang spasi, tab dan baris baru.           | `/tools/whitespace-remover`     |
| Slug Generator         | Buat segmen URL dari judul.                | `/tools/slug-generator`         |
| Text Diff              | Lihat baris yang ditambah dan dihapus.     | `/tools/text-diff`              |
| Lorem Ipsum Generator  | Siapkan paragraf untuk maket.              | `/tools/lorem-ipsum-generator`  |
| Text Statistics        | Periksa kata, baris dan ukuran UTF-8.      | `/tools/text-statistics`        |
| Line Number Generator  | Tambahkan nomor di awal baris.             | `/tools/line-number-generator`  |

## Encoding

Pilih arah konversi jika tersedia. Byte dipisahkan spasi. ASCII menggunakan nilai ASCII untuk teks dasar dan byte UTF-8 untuk Unicode. URL diproses per komponen.

| Alat                | Penggunaan                            | Jalur                        |
| ------------------- | ------------------------------------- | ---------------------------- |
| Base64 Encoder      | Enkode teks UTF-8 ke Base64.          | `/tools/base64-encoder`      |
| Base64 Decoder      | Baca teks dari data Base64.           | `/tools/base64-decoder`      |
| URL Encoder         | Amankan karakter dalam parameter URL. | `/tools/url-encoder`         |
| URL Decoder         | Baca kembali komponen URL.            | `/tools/url-decoder`         |
| HTML Entity Encoder | Ubah simbol ke entitas HTML.          | `/tools/html-entity-encoder` |
| HTML Entity Decoder | Pulihkan karakter dari entitas HTML.  | `/tools/html-entity-decoder` |
| Unicode Converter   | Konversi teks dan kode U+.            | `/tools/unicode-converter`   |
| Hex Converter       | Baca atau tulis byte heksadesimal.    | `/tools/hex-converter`       |
| Binary Converter    | Baca atau tulis byte biner.           | `/tools/binary-converter`    |
| ASCII Converter     | Baca atau tulis byte desimal UTF-8.   | `/tools/ascii-converter`     |

## Generator

Ubah jumlah atau parameter lalu buat ulang. UUID, angka dan string memakai Web Crypto. Barcode memakai ASCII cetak. Lisensi MIT yang dihasilkan adalah templat untuk proyek pengguna.

| Alat                       | Penggunaan                               | Jalur                               |
| -------------------------- | ---------------------------------------- | ----------------------------------- |
| UUID v4 Generator          | Buat ID unik secara acak.                | `/tools/uuid-v4-generator`          |
| Random Number Generator    | Pilih bilangan bulat dalam rentang.      | `/tools/random-number-generator`    |
| Random String Generator    | Buat string acak dengan alfabet pilihan. | `/tools/random-string-generator`    |
| QR Code Generator          | Buat kode QR dari teks atau URL.         | `/tools/qr-code-generator`          |
| Barcode Generator          | Buat barcode format CODE128.             | `/tools/barcode-generator`          |
| Timestamp Generator        | Ambil stempel waktu saat ini.            | `/tools/timestamp-generator`        |
| Placeholder Text Generator | Isi maket dengan teks contoh.            | `/tools/placeholder-text-generator` |
| HTML Boilerplate Generator | Mulai halaman dengan struktur HTML5.     | `/tools/html-boilerplate-generator` |
| CSS Reset Generator        | Siapkan aturan dasar stylesheet.         | `/tools/css-reset-generator`        |
| .gitignore Generator       | Pilih berkas yang diabaikan Git.         | `/tools/gitignore-generator`        |
| License Template Generator | Buat teks MIT dengan nama pemilik.       | `/tools/license-template-generator` |
| README Template Generator  | Susun kerangka dokumentasi proyek.       | `/tools/readme-template-generator`  |

## Warna & Desain

Pilih warna solid atau masukkan notasi CSS. Radius memakai satu sampai empat angka. Kecerahan filter memakai persen. Palet diekspor sebagai deklarasi variabel yang bisa ditempel di blok :root.

| Alat                    | Penggunaan                                   | Jalur                            |
| ----------------------- | -------------------------------------------- | -------------------------------- |
| Color Picker            | Ambil nilai warna untuk CSS.                 | `/tools/color-picker`            |
| HEX to RGB              | Baca komponen merah, hijau dan biru.         | `/tools/hex-to-rgb`              |
| RGB to HEX              | Ubah nilai RGB ke notasi heksadesimal.       | `/tools/rgb-to-hex`              |
| HSL Converter           | Konversi warna ke rona, saturasi dan cahaya. | `/tools/hsl-converter`           |
| Color Palette Generator | Susun palet dari satu warna dasar.           | `/tools/color-palette-generator` |
| CSS Gradient Generator  | Atur arah dan titik warna gradasi.           | `/tools/css-gradient-generator`  |
| Contrast Checker        | Uji keterbacaan sesuai WCAG AA dan AAA.      | `/tools/contrast-checker`        |
| Box Shadow Generator    | Sesuaikan bayangan elemen CSS.               | `/tools/box-shadow-generator`    |
| Border Radius Generator | Bulatkan keempat sudut elemen.               | `/tools/border-radius-generator` |
| CSS Triangle Generator  | Gambar segitiga dengan border CSS.           | `/tools/css-triangle-generator`  |
| CSS Filter Generator    | Atur kecerahan, kontras dan blur.            | `/tools/css-filter-generator`    |
| SVG Viewer              | Periksa tampilan vektor SVG.                 | `/tools/svg-viewer`              |

## Tanggal & Waktu

Pakai ISO 8601 dengan offset atau UTC. Contoh zona IANA adalah Asia/Jakarta. Cron memakai urutan menit, jam, tanggal, bulan dan hari. Hari Minggu bernilai 0. Durasi dan hitung mundur memakai detik.

| Alat                     | Penggunaan                              | Jalur                             |
| ------------------------ | --------------------------------------- | --------------------------------- |
| Unix Timestamp Converter | Konversi detik Unix dan tanggal ISO.    | `/tools/unix-timestamp-converter` |
| Date Difference          | Hitung jarak antara dua tanggal.        | `/tools/date-difference`          |
| Time Zone Converter      | Pindahkan waktu ke zona IANA lain.      | `/tools/time-zone-converter`      |
| Date Formatter           | Format tanggal dengan pola Luxon.       | `/tools/date-formatter`           |
| Countdown Timer          | Hitung mundur dari durasi dalam detik.  | `/tools/countdown-timer`          |
| Stopwatch                | Ukur waktu yang berlalu.                | `/tools/stopwatch`                |
| Cron Expression Builder  | Susun jadwal dan periksa lima eksekusi. | `/tools/cron-expression-builder`  |
| Duration Converter       | Uraikan detik ke satuan waktu.          | `/tools/duration-converter`       |

## Kode

Tempel sumber. Markdown menghapus markup aktif, gambar dan tautan. Regex memakai sintaks JavaScript tanpa garis miring pembatas, maksimum 1.000 kecocokan. Referensi dapat dicari berdasarkan potongan istilah.

| Alat                       | Penggunaan                                | Jalur                               |
| -------------------------- | ----------------------------------------- | ----------------------------------- |
| Markdown Editor            | Tulis Markdown dengan pratinjau langsung. | `/tools/markdown-editor`            |
| Markdown Preview           | Baca hasil render dokumen Markdown.       | `/tools/markdown-preview`           |
| HTML Formatter             | Rapikan struktur halaman HTML.            | `/tools/html-formatter`             |
| CSS Formatter              | Rapikan aturan CSS.                       | `/tools/css-formatter`              |
| JavaScript Formatter       | Format sumber JavaScript.                 | `/tools/javascript-formatter`       |
| TypeScript Formatter       | Format sumber TypeScript.                 | `/tools/typescript-formatter`       |
| SQL Formatter              | Atur indentasi kueri SQL.                 | `/tools/sql-formatter`              |
| Code Diff Viewer           | Bandingkan perubahan dua versi kode.      | `/tools/code-diff-viewer`           |
| Regex Tester               | Uji pola dan lihat hasil pencocokan.      | `/tools/regex-tester`               |
| HTTP Status Code Reference | Cari kode dan arti respons HTTP.          | `/tools/http-status-code-reference` |
| MIME Type Reference        | Temukan tipe media atau ekstensi berkas.  | `/tools/mime-type-reference`        |
| HTML Tag Reference         | Cari elemen HTML dan tautan referensinya. | `/tools/html-tag-reference`         |
| CSS Unit Converter         | Konversi px, rem dan em.                  | `/tools/css-unit-converter`         |
| CSS Specificity Calculator | Hitung bobot selector CSS.                | `/tools/css-specificity-calculator` |

## Konverter

Gunakan satuan peka kapital seperti km, m, kg atau lb. Untuk ukuran berkas, MB memakai basis 1000 dan MiB basis 1024. Data URL menyertakan jenis media. Gambar bergerak menjadi satu bingkai. CSV menampilkan 500 baris pertama dari hasil pengurutan.

| Alat                   | Penggunaan                                  | Jalur                           |
| ---------------------- | ------------------------------------------- | ------------------------------- |
| Number Base Converter  | Konversi bilangan bulat antar basis.        | `/tools/number-base-converter`  |
| Unit Converter         | Konversi satuan panjang, massa dan lainnya. | `/tools/unit-converter`         |
| File Size Converter    | Bandingkan satuan byte SI dan IEC.          | `/tools/file-size-converter`    |
| Image to Base64        | Siapkan data URL dari gambar.               | `/tools/image-to-base64`        |
| Base64 to Image        | Pulihkan gambar dari data URL.              | `/tools/base64-to-image`        |
| Image Format Converter | Ekspor gambar sebagai PNG, JPEG atau WebP.  | `/tools/image-format-converter` |
| Image Resizer          | Ubah lebar dengan rasio tetap.              | `/tools/image-resizer`          |
| Image Compressor       | Atur kualitas kompresi gambar.              | `/tools/image-compressor`       |
| SVG to PNG             | Rasterisasi vektor ke PNG.                  | `/tools/svg-to-png`             |
| CSV Viewer             | Periksa tabel dan urutkan kolom CSV.        | `/tools/csv-viewer`             |
