import { Link, useLocation } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { version as nomorVersi } from "../package.json";
import { daftar } from "./fitur/daftar";
import { contoh, otomatis, gambar } from "./fitur/opsi";
export function Info() {
  const jalur = useLocation().pathname;
  const versi = useQuery({
    queryKey: ["versi"],
    queryFn: async () => (await import("../CHANGELOG.md?raw")).default,
    enabled: jalur === "/changelog",
  });
  return (
    <div className="prosa">
      {jalur === "/privasi" ? (
        <>
          <h1>Privasi</h1>
          <p>
            Alat berjalan di perangkat kamu. DevVault tidak mengirim isi editor
            untuk pemrosesan atau analitik. Server menerima permintaan halaman
            dan aset, termasuk jalur alat.
          </p>
          <p>
            Favorit, sematan, pengaturan, serta riwayat nama alat dan hitungan
            disimpan di localStorage. Draf teks hanya disimpan jika diaktifkan.
            Siapa pun yang memakai profil browser yang sama bisa membacanya.
          </p>
          <p>
            Versi produksi menyimpan aset dan halaman yang dikunjungi dalam
            cache untuk akses luring. Hapus data situs melalui browser untuk
            membersihkan cache, atau kelola draf dan riwayat di{" "}
            <Link to="/pengaturan">Pengaturan</Link>.
          </p>
        </>
      ) : jalur === "/tentang" ? (
        <>
          <img width="68" src="/favicon.svg" alt="" />
          <h1>Tentang DevVault</h1>
          <p>
            DevVault menyediakan {daftar.length} alat untuk pemrogram. Kamu bisa
            merapikan JSON, membandingkan kode, membuat palet warna, dan
            mengubah ukuran gambar langsung di peramban tanpa membuat akun.
          </p>
          <p>
            Alat memproses data di perangkatmu. DevVault hanya menyimpan isi
            editor jika kamu mengaktifkan penyimpanan draf di{" "}
            <Link to="/pengaturan">Pengaturan</Link>.
          </p>
          <p>
            <a href="https://github.com/hairift">hairift</a> mengembangkan
            DevVault dengan TanStack Start, React, dan TypeScript.
          </p>
          <div className="kontrol">
            <a
              href={`https://github.com/hairift/DevVault/releases/tag/v${nomorVersi}`}
            >
              Rilis v{nomorVersi}
            </a>
            <a href="https://github.com/hairift/DevVault">
              Kode sumber di GitHub
            </a>
          </div>
        </>
      ) : jalur === "/changelog" ? (
        <>
          <h1>Catatan versi</h1>
          {versi.isError ? (
            <p>Catatan versi gagal dimuat.</p>
          ) : versi.data ? (
            versi.data
              .split("\n")
              .map((baris) =>
                baris.startsWith("## ") ? (
                  <h2 key={baris}>{baris.slice(3)}</h2>
                ) : baris.trim() ? (
                  <p key={baris}>{baris.replace(/^- /, "")}</p>
                ) : null,
              )
          ) : (
            <p>Memuat…</p>
          )}
        </>
      ) : (
        <>
          <h1>Dokumentasi</h1>
          <h2>Pintasan keyboard</h2>
          <p>
            Ctrl atau Cmd + K membuka pencarian. Gunakan panah atas dan bawah
            lalu Enter untuk membuka alat. Esc menutup dialog. Ctrl atau Cmd + B
            meringkas sidebar.
          </p>
          <h2>Alur kerja</h2>
          <p>
            Pilih alat dan klik Contoh, tempel teks atau seret berkas. Hasil
            diperbarui otomatis. Gunakan ikon salin dan unduh di panel kanan.
            Bintang menambahkan favorit, pin menyematkan alat ke dashboard.
          </p>
          <p>
            Batas teks 500.000 karakter. JSON memakai presisi angka JavaScript.
            CSV menyimpan nilai sebagai teks. XML dan YAML dapat mengubah tipe
            atau struktur. Tanggal tanpa zona dibaca sebagai UTC. Regex berhenti
            setelah dua detik. Pratinjau Markdown menghilangkan elemen aktif,
            tautan dan gambar.
          </p>
          <h2>Panduan alat</h2>
          {daftar.map((a) => (
            <details key={a.id}>
              <summary>{a.nama}</summary>
              <p>{a.deskripsi}</p>
              <pre>
                {otomatis.includes(a.id)
                  ? "Atur opsi bila tersedia lalu pilih Buat ulang."
                  : gambar(a.id)
                    ? "Gunakan Contoh atau unggah berkas yang sesuai."
                    : contoh(a.id)}
              </pre>
              <Link to="/tools/$slug" params={{ slug: a.slug }}>
                Buka alat
              </Link>
            </details>
          ))}
        </>
      )}
      <div className="kontrol">
        {Object.entries({
          "/tentang": "Tentang",
          "/dokumentasi": "Dokumentasi",
          "/privasi": "Privasi",
          "/changelog": "Catatan versi",
        })
          .filter(([v]) => v !== jalur)
          .map(([v, nama]) => (
            <Link key={v} to={v}>
              {nama}
            </Link>
          ))}
      </div>
    </div>
  );
}
