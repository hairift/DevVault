# Instalasi

Gunakan Node.js 22.18.0 dan pnpm 10.19.0 agar sesuai dengan lingkungan pengujian. Jalankan dari direktori yang boleh ditulis karena router membuat berkas rute.

Untuk memakai versi stabil, buka [rilis DevVault](https://github.com/hairift/DevVault/releases/latest), unduh arsip kode sumber ZIP, lalu ekstrak. Buka terminal di folder yang berisi package.json dan jalankan dua perintah terakhir di bawah ini.

Untuk memakai kode terbaru dari cabang main, jalankan keempat perintah berikut.

```sh
git clone https://github.com/hairift/DevVault.git
cd DevVault
pnpm install --frozen-lockfile
pnpm dev
```

Buka alamat yang ditampilkan Vite. Tidak ada kunci API, basis data atau berkas lingkungan yang harus disiapkan.

Untuk menilai hasil akhir, jalankan `pnpm build` lalu `pnpm preview`. Preview melayani hasil build lokal. Hosting dengan SSR membutuhkan runtime server yang sesuai dengan TanStack Start. Gunakan HTTPS atau localhost untuk clipboard, UUID dan service worker. Server preview hanya untuk verifikasi.

Ikuti [panduan pengujian](PENGUJIAN.md) sebelum mengirim perubahan.
