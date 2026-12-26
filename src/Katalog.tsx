import { Link, useLocation } from "@tanstack/react-router";
import { useState, memo } from "react";
import {
  Search,
  Pin,
  Star,
  LayoutGrid,
  List,
  Plus,
  ChevronRight,
  ArrowUpRight,
  SlidersHorizontal,
} from "lucide-react";
import { daftar, kategori, cari, urut, type Alat } from "./fitur/daftar";
import { gunakan } from "./ruang";

const Gelombang = memo(function Gelombang() {
  const titik = (x: number, z: number) =>
    [
      x * 7,
      Math.round(
        (115 +
          z * 2.35 -
          95 * Math.exp(-(((x - 69 - z * 0.31) / 16) ** 2)) -
          60 * Math.exp(-(((x - 30 + z * 0.48) / 17) ** 2)) +
          20 * Math.sin(x * 0.129 + z * 0.087)) *
          10,
      ) / 10,
    ].join(",");
  const garis = (n: number, f: (i: number) => string) =>
    "M" + Array.from({ length: n }, (_, i) => f(i)).join(" ");
  return (
    <svg
      aria-hidden="true"
      className="ombak"
      viewBox="0 0 700 230"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth=".75"
    >
      <path d={garis(51, (z) => garis(101, (x) => titik(x, z))).slice(1)} />
      <path
        opacity=".52"
        d={garis(101, (x) => garis(51, (z) => titik(x, z))).slice(1)}
      />
    </svg>
  );
});
export function Tanda({
  alat,
  jenis,
}: {
  alat: Alat;
  jenis: "pin" | "favorit";
}) {
  const { p, tandai } = gunakan(),
    Ikon = jenis === "pin" ? Pin : Star,
    ada = p[jenis].includes(alat.id);
  return (
    <button
      aria-pressed={ada}
      title={(ada ? "Lepas " : "Tambah ") + jenis + " " + alat.nama}
      onClick={() => tandai(alat.id, jenis)}
    >
      <Ikon fill={ada ? "currentColor" : "none"} />
    </button>
  );
}
export function IkonAlat({ alat }: { alat: Alat }) {
  return (
    <div className={"simbol warna" + alat.kelompok}>
      <alat.Ikon />
    </div>
  );
}
function Koleksi({
  data,
  pin = false,
  stat = false,
}: {
  data: Alat[];
  pin?: boolean;
  stat?: boolean;
}) {
  const { p } = gunakan();
  return data.length ? (
    <div className={pin ? "sematan" : p.baris ? "daftar" : "petak"}>
      {data.map((a) => (
        <article key={a.id}>
          <IkonAlat alat={a} />
          <div className="info">
            <Link to="/tools/$slug" params={{ slug: a.slug }}>
              {a.nama}
            </Link>
            <p>{stat ? (p.hitung[a.id] || 0) + " kali dibuka" : a.deskripsi}</p>
          </div>
          <div className="aksi">
            {!pin && <Tanda alat={a} jenis="pin" />}
            <Tanda alat={a} jenis={pin ? "pin" : "favorit"} />
          </div>
        </article>
      ))}
    </div>
  ) : (
    <div className="kosong">
      Belum ada alat di sini. <Link to="/tools">Jelajahi semua alat</Link>
    </div>
  );
}
export function Katalog() {
  const { p, ubah, buka } = gunakan(),
    { pathname, searchStr } = useLocation(),
    [tab, pilih] = useState(0),
    [q, ketik] = useState(""),
    [edit, atur] = useState(false);
  const id = new URLSearchParams(searchStr).get("id"),
    kel = id !== null ? kategori[+id] : null;
  const sering = [...p.terakhir].sort((a, b) => p.hitung[b] - p.hitung[a]);
  const tabNama = [
    "Rekomendasi",
    "Terakhir dipakai",
    "Sering dipakai",
    "Favorit",
  ];
  const rekomendasi = [
    ...new Set([81, 44, 73, 65, 27, 58, 5, 79, 94, ...daftar.map((a) => a.id)]),
  ]
    .filter((i) => !p.pin.includes(i) && !sering.includes(i))
    .sort(
      (a, b) =>
        Number(daftar[b - 1].kelompok === daftar[sering[0] - 1]?.kelompok) -
        Number(daftar[a - 1].kelompok === daftar[sering[0] - 1]?.kelompok),
    );
  const tampilan = (
    <div className="mode">
      <button
        aria-pressed={!p.baris}
        title="Tampilan grid"
        onClick={() => ubah({ baris: false })}
      >
        <LayoutGrid />
      </button>
      <button
        aria-pressed={p.baris}
        title="Tampilan daftar"
        onClick={() => ubah({ baris: true })}
      >
        <List />
      </button>
    </div>
  );
  if (pathname === "/")
    return (
      <>
        <section className="hero">
          <Gelombang />
          <h1>Developer Workspace</h1>
          <p>96 alat dalam 8 kategori. Semua berjalan di browser kamu.</p>
          <button className="cari" onClick={buka}>
            <Search />
            Cari alat, misalnya JSON Formatter…<kbd>Ctrl K</kbd>
          </button>
        </section>
        <div className="judul">
          <h2>
            <Pin />
            Disematkan
          </h2>
          <button onClick={() => atur(!edit)}>
            <SlidersHorizontal />
            {edit ? "Selesai" : "Atur"}
          </button>
        </div>
        {edit ? (
          <div className="atur">
            {daftar.map((a) => (
              <button
                key={a.id}
                aria-pressed={p.pin.includes(a.id)}
                onClick={() =>
                  ubah({
                    pin: p.pin.includes(a.id)
                      ? p.pin.filter((i) => i !== a.id)
                      : [...p.pin, a.id],
                  })
                }
              >
                {p.pin.includes(a.id) ? <Pin /> : <Plus />}
                {a.nama}
              </button>
            ))}
          </div>
        ) : (
          <Koleksi data={urut(p.pin)} pin />
        )}
        <div className="tab">
          <div>
            {tabNama.map((n, i) => (
              <button key={n} aria-pressed={i === tab} onClick={() => pilih(i)}>
                {n}
              </button>
            ))}
          </div>
          <select
            className="tab-mini"
            aria-label="Pilihan alat"
            value={tab}
            onChange={(e) => pilih(+e.target.value)}
          >
            {tabNama.map((n, i) => (
              <option value={i} key={n}>
                {n}
              </option>
            ))}
          </select>
          {tampilan}
        </div>
        <Koleksi
          data={urut(
            [rekomendasi.slice(0, 9), p.terakhir, sering, p.favorit][tab],
          )}
          stat={tab === 2}
        />
        <Link className="lanjut" to="/tools">
          Lihat semua alat <ChevronRight />
        </Link>
      </>
    );
  if (pathname === "/kategori" && !kel)
    return (
      <>
        <h1>Kategori</h1>
        <div className="petak mt-6">
          {kategori.map(({ nama, Ikon }, i) => (
            <article key={nama}>
              <div className={"simbol warna" + i}>
                <Ikon />
              </div>
              <Link to="/kategori" search={{ id: i }}>
                {nama}
              </Link>
              <small>{daftar.filter((a) => a.kelompok === i).length}</small>
              <ArrowUpRight />
            </article>
          ))}
        </div>
      </>
    );
  const terakhir = pathname === "/terakhir-digunakan",
    favorit = pathname === "/favorit";
  const data = terakhir
    ? urut(p.terakhir)
    : favorit
      ? urut(p.favorit)
      : cari(q).filter((a) => !kel || a.kelompok === Number(id));
  return (
    <>
      <div className="judul pertama">
        <h1>
          {terakhir
            ? "Terakhir dipakai"
            : favorit
              ? "Favorit"
              : kel?.nama || "Semua alat"}
        </h1>
        {tampilan}
      </div>
      {terakhir ? (
        <p className="mb-5">
          {p.riwayat
            ? Object.values(p.hitung).reduce((a, b) => a + b, 0) +
              " kunjungan alat di perangkat ini"
            : "Riwayat dinonaktifkan di Pengaturan"}
        </p>
      ) : (
        !favorit && (
          <div className="pencarian mb-6">
            <Search />
            <input
              aria-label="Filter alat"
              placeholder="Filter alat…"
              value={q}
              onChange={(e) => ketik(e.target.value)}
            />
            {data.length} alat
          </div>
        )
      )}
      {!data.length && q ? (
        <p>Tidak ditemukan. Hapus filter atau coba nama lain.</p>
      ) : (
        <Koleksi data={data} stat={terakhir} />
      )}
    </>
  );
}
