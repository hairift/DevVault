<div align="center">
<img src="public/logo/devvault-icon.svg" alt="Monogram DV" width="76" />
<h1>DevVault</h1>
<p>96 alat untuk pemrogram dalam satu ruang kerja.</p>
<a href="https://github.com/hairift/DevVault/releases/latest"><img src="https://img.shields.io/badge/versi-1.0.0-187d6c" alt="Unduh rilis DevVault 1.0.0" /></a>
<img src="https://img.shields.io/badge/TypeScript-strict-3178c6" alt="TypeScript strict" />
<a href="https://github.com/hairift/DevVault/actions/workflows/ci.yml"><img src="https://github.com/hairift/DevVault/actions/workflows/ci.yml/badge.svg" alt="Verifikasi CI" /></a>
</div>

![Dashboard DevVault](docs/screenshot/dashboard-desktop.png)

DevVault menyediakan **96 alat dalam delapan kategori** untuk memeriksa data, mengubah format, menyiapkan kode, dan mengolah aset langsung di browser. Tidak perlu mendaftar atau memasukkan kunci API.

Tekan **Ctrl + K** atau **Cmd + K**, ketik nama alat, lalu tekan Enter. Pilih **Contoh** untuk mencoba data bawaan. Sematkan alat yang sering dipakai atau tandai dengan bintang untuk menyimpannya di Favorit.

<details>
<summary>Lihat editor, tema, pengaturan dan tampilan ponsel</summary>
<table>
<tr><td align="center" width="50%"><img src="docs/screenshot/json-formatter.png" alt="JSON Formatter" width="100%"/><br/><b>JSON Formatter</b></td>
<td align="center" width="50%"><img src="docs/screenshot/color-generator.png" alt="Palet warna" width="100%"/><br/><b>Palet warna</b></td></tr>
<tr><td align="center" width="50%"><img src="docs/screenshot/text-tools.png" alt="Konversi teks" width="100%"/><br/><b>Konversi teks</b></td>
<td align="center" width="50%"><img src="docs/screenshot/markdown-editor.png" alt="Editor Markdown" width="100%"/><br/><b>Editor Markdown</b></td></tr>
<tr><td align="center" width="50%"><img src="docs/screenshot/qr-generator.png" alt="Kode QR" width="100%"/><br/><b>Kode QR</b></td>
<td align="center" width="50%"><img src="docs/screenshot/command-palette.png" alt="Pencarian cepat" width="100%"/><br/><b>Pencarian cepat</b></td></tr>
<tr><td align="center" width="50%"><img src="docs/screenshot/dashboard-dark.png" alt="Mode daftar gelap" width="100%"/><br/><b>Mode daftar gelap</b></td>
<td align="center" width="50%"><img src="docs/screenshot/dashboard-light.png" alt="Tema terang" width="100%"/><br/><b>Tema terang</b></td></tr>
<tr><td align="center" width="50%"><img src="docs/screenshot/pengaturan.png" alt="Preferensi lokal" width="100%"/><br/><b>Preferensi lokal</b></td>
<td align="center" width="50%"><img src="docs/screenshot/mobile-preview.png" alt="Dashboard ponsel" width="29%"/><br/><b>Dashboard ponsel</b></td></tr>
</table>
</details>

## Fitur utama

- Editor dua panel dengan nomor baris, pewarnaan sintaks, unggah, seret berkas, salin dan unduh.
- Pratinjau Markdown, CSS, SVG, gambar, pohon JSON dan tabel CSV.
- Pilihan tema, pin, riwayat opsional, statistik dan rekomendasi dari aktivitas lokal.
- Ekspor preferensi tanpa isi draf. Penyimpanan draf teks hanya aktif jika dipilih.
- Dukungan luring untuk halaman dan modul yang telah dimuat di versi produksi.

## Katalog

- **JSON & Data** · JSON Formatter, JSON Validator, JSON Minifier, JSON Tree Viewer, JSON to CSV, CSV to JSON, JSON to YAML, YAML to JSON, JSON to XML, XML to JSON, JSON Diff, JSON Escape, JSON Unescape, JSON to TypeScript, JSON Schema Validator.
- **Teks** · Word Counter, Character Counter, Case Converter, Remove Duplicate Lines, Remove Empty Lines, Sort Lines, Reverse Text, Text Repeater, Find and Replace, Whitespace Remover, Slug Generator, Text Diff, Lorem Ipsum Generator, Text Statistics, Line Number Generator.
- **Encoding** · Base64 Encoder, Base64 Decoder, URL Encoder, URL Decoder, HTML Entity Encoder, HTML Entity Decoder, Unicode Converter, Hex Converter, Binary Converter, ASCII Converter.
- **Generator** · UUID v4 Generator, Random Number Generator, Random String Generator, QR Code Generator, Barcode Generator, Timestamp Generator, Placeholder Text Generator, HTML Boilerplate Generator, CSS Reset Generator, .gitignore Generator, License Template Generator, README Template Generator.
- **Warna & Desain** · Color Picker, HEX to RGB, RGB to HEX, HSL Converter, Color Palette Generator, CSS Gradient Generator, Contrast Checker, Box Shadow Generator, Border Radius Generator, CSS Triangle Generator, CSS Filter Generator, SVG Viewer.
- **Tanggal & Waktu** · Unix Timestamp Converter, Date Difference, Time Zone Converter, Date Formatter, Countdown Timer, Stopwatch, Cron Expression Builder, Duration Converter.
- **Kode** · Markdown Editor, Markdown Preview, HTML Formatter, CSS Formatter, JavaScript Formatter, TypeScript Formatter, SQL Formatter, Code Diff Viewer, Regex Tester, HTTP Status Code Reference, MIME Type Reference, HTML Tag Reference, CSS Unit Converter, CSS Specificity Calculator.
- **Konverter** · Number Base Converter, Unit Converter, File Size Converter, Image to Base64, Base64 to Image, Image Format Converter, Image Resizer, Image Compressor, SVG to PNG, CSV Viewer.

Baca [petunjuk setiap alat dan batas konversi](docs/PANDUAN-PENGGUNA.md).

## Menjalankan aplikasi

[Unduh rilis stabil](https://github.com/hairift/DevVault/releases/latest) atau gunakan Git untuk mengambil versi terbaru dari cabang main.

Gunakan Node.js 22.18.0 dan pnpm 10.19.0.

```sh
git clone https://github.com/hairift/DevVault.git
cd DevVault
pnpm install --frozen-lockfile
pnpm dev
```

Untuk mencoba versi produksi secara lokal, jalankan `pnpm build` lalu `pnpm preview`. Lihat [instalasi](docs/INSTALASI.md) dan [pemecahan masalah](docs/TROUBLESHOOTING.md).

## Teknologi dan struktur

TanStack Start dan Router menangani SSR dan navigasi. React dan TypeScript strict membentuk antarmuka. Tailwind CSS, Lucide, DM Sans dan CodeMirror 6 melengkapi editor. TanStack Table mengelola CSV, Form menangani impor, Query memuat catatan versi, dan Zod memvalidasi preferensi.

| Lokasi         | Tanggung jawab                            |
| -------------- | ----------------------------------------- |
| src/routes     | Halaman dan validasi rute                 |
| src/fitur      | Katalog, opsi dan fungsi pemrosesan       |
| src/pekerja.ts | Isolasi pekerjaan teks dan regex          |
| src/ruang.ts   | Kontrak preferensi dan penyimpanan        |
| src/*.tsx      | Navigasi, editor, pratinjau, pengaturan   |
| public         | Logo, manifest dan service worker         |
| tests          | Unit, integrasi dan browser               |
| docs           | Spesifikasi, petunjuk dan tangkapan layar |

## Pengujian

```sh
pnpm build
pnpm typecheck
pnpm lint
pnpm format
pnpm test
pnpm exec playwright install chromium
pnpm e2e
```

Lihat [metode pengujian](docs/PENGUJIAN.md) dan [hasil audit lokal](AUDIT.md).

## Dokumentasi

[PRD](docs/PRD.md) · [Arsitektur](docs/ARSITEKTUR.md) · [Desain](docs/DESIGN-SYSTEM.md) · [Panduan pengembang](docs/PANDUAN-DEVELOPER.md) · [Catatan versi](CHANGELOG.md) · [Progres](PROGRES.md)

## Langkah berikutnya

Perluas pemeriksaan lintas browser, pengolahan berkas besar secara bertahap, dan pengaturan cache luring. Lihat [panduan kontribusi](CONTRIBUTING.md) untuk menyampaikan masalah atau perubahan.

## Kepemilikan

Pemilik proyek adalah [hairift](https://github.com/hairift). Lisensi distribusi proyek belum ditentukan.
