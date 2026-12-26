# Pengujian

CI menginstal lockfile, menjalankan build produksi, TypeScript, ESLint, Prettier, Vitest dengan cakupan V8 dan Playwright pada Chromium. Ikuti perintah di README. Jalankan build lebih dahulu agar rute tergenerasi dan preview memuat kode terkini.

Vitest mencakup logika src/fitur selain metadata katalog. Ambang baris 80%. Tes unit memeriksa keluaran contoh, masukan kosong yang memerlukan data, batas numerik, kesalahan format, konversi bolak-balik Unicode dan beberapa hasil eksak. Tes integrasi memakai jsdom dan pengganti Canvas serta Image. Playwright memakai decoder dan canvas browser sungguhan.

Playwright menjalankan setiap slug dengan contoh atau hasil otomatis, memeriksa halaman, hasil, galat runtime dan konsol. Kelompok tes ruang kerja menguji pencarian, navigasi, impor dan ekspor, favorit, tema, clipboard, reset, ukuran layar dan aksesibilitas. Axe memeriksa aturan WCAG A dan AA terpilih pada dashboard dua tema serta pengaturan. Pemeriksaan ini tidak menggantikan pengujian pembaca layar manual.

Untuk membuat tangkapan layar sesudah build pada PowerShell, jalankan `$env:FOTO=1` lalu `pnpm e2e`. Gunakan profil pengujian kosong. Ukuran desktop 1440 × 940, ponsel 375 × 844. Periksa hasil di docs/screenshot.
