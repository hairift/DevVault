import { Cron, Preset, ModeBaca } from "./Pilihan";
import { useLocation } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useState, useRef } from "react";
import { Upload, Copy, Download, Eraser, FileText, Play } from "lucide-react";
import { daftar, type Alat } from "./fitur/daftar";
import { bawaan, bidang, contoh, gambar, otomatis } from "./fitur/opsi";
import { gunakan, unduh } from "./ruang";
import { Tanda, IkonAlat } from "./Katalog";
import { media, sanitasi } from "./fitur/media";
import { Tabel, Pohon, Jam, Desain, Markdown } from "./Pratinjau";
const Editor = lazy(() => import("./Editor"));
export function Detail() {
  const path = useLocation().pathname;
  const alat = daftar.find((a) => path === "/tools/" + a.slug);
  return alat ? <Meja key={alat.id} alat={alat} /> : null;
}
const ekstensi: Record<number, string> = {
  1: "json",
  3: "json",
  5: "csv",
  6: "json",
  7: "yaml",
  8: "json",
  9: "xml",
  10: "json",
  14: "ts",
  48: "html",
  49: "css",
  52: "md",
  73: "html",
  74: "html",
  75: "html",
  76: "css",
  77: "js",
  78: "ts",
  79: "sql",
};
function Meja({ alat }: { alat: Alat }) {
  const { id, slug } = alat,
    { p, ubah, pesan } = gunakan(),
    draf = "dv-draf-" + slug;
  const otomatisasi = otomatis.includes(id),
    foto = gambar(id),
    visual = foto || [44, 45, 64].includes(id),
    fileFoto = foto && ![91, 95].includes(id),
    jam = id === 69 || id === 70,
    md = id === 73 || id === 74,
    desain = id >= 53 && id <= 63;
  const [s, tulis] = useState(""),
    [o, atur] = useState(() => bawaan(id)),
    [hasil, setHasil] = useState(""),
    [galat, gagal] = useState(""),
    [ulang, jalankan] = useState(0),
    [sibuk, tunggu] = useState(false),
    [siap, setSiap] = useState(false);
  const file = useRef<HTMLInputElement>(null),
    pekerja = useRef<Worker | null>(null);
  useEffect(() => {
    setSiap(true);
    return () => pekerja.current?.terminate();
  }, []);
  const simpan = p.draf && !foto && !otomatisasi;
  useEffect(() => {
    if (simpan)
      try {
        const lama = localStorage.getItem(draf);
        if (lama) tulis(lama);
      } catch {
        pesan("Draf tidak dapat dibaca");
      }
  }, [simpan, draf, pesan]);
  function masukan(nilai: string) {
    tulis(nilai);
    if (simpan)
      try {
        if (nilai && nilai.length <= 500000) localStorage.setItem(draf, nilai);
        else localStorage.removeItem(draf);
      } catch {
        pesan("Draf tidak tersimpan");
      }
  }
  useEffect(() => {
    setHasil("");
    gagal("");
    if (!otomatisasi && !s) {
      tunggu(false);
      return;
    }
    if (s.length > (foto ? 15000000 : 500000)) {
      gagal("Masukan terlalu besar");
      tunggu(false);
      return;
    }
    let aktif = true,
      batas: ReturnType<typeof setTimeout> | undefined;
    tunggu(true);
    function selesai(nilai: string, kesalahan = "") {
      if (!aktif) return;
      clearTimeout(batas);
      batas = undefined;
      setHasil(nilai);
      gagal(kesalahan);
      tunggu(false);
    }
    const t = setTimeout(() => {
      if (visual) {
        media(id, s, o)
          .then((v) => selesai(v))
          .catch((e) => selesai("", "Periksa gambar atau teks. " + String(e)));
        return;
      }
      const w = (pekerja.current ??= new Worker(
        new URL("./pekerja.ts", import.meta.url),
        { type: "module" },
      ));
      w.onmessage = (e) => selesai(e.data.hasil || "", e.data.galat);
      w.onerror = () => {
        pekerja.current = null;
        w.terminate();
        selesai("", "Pemroses tidak dapat dimuat. Coba lagi.");
      };
      w.postMessage({ id, s, o, spasi: p.spasi });
      batas = setTimeout(
        () => {
          w.terminate();
          pekerja.current = null;
          selesai("", "Batas waktu habis. Sederhanakan masukan.");
        },
        id === 81 ? 2000 : 12000,
      );
    }, 180);
    return () => {
      aktif = false;
      clearTimeout(t);
      if (batas) {
        clearTimeout(batas);
        pekerja.current?.terminate();
        pekerja.current = null;
      }
    };
  }, [s, id, o, p.spasi, ulang, visual, otomatisasi]);
  function muat(f?: File) {
    if (!f) return;
    if (f.size > (fileFoto ? 10000000 : foto ? 15000000 : 500000))
      return pesan(
        "Berkas terlalu besar. Batas " +
          (fileFoto ? "10 MB" : foto ? "15 MB" : "500 KB"),
      );
    const baca = new FileReader();
    baca.onload = () => masukan(String(baca.result));
    baca.onerror = () => pesan("Berkas gagal dibaca");
    if (fileFoto) baca.readAsDataURL(f);
    else baca.readAsText(f);
  }

  const gambarJadi = visual && id !== 90;
  const nama =
    slug +
    "." +
    (gambarJadi
      ? hasil.match(/^data:image\/(\w+)/)?.[1] || "png"
      : desain && id !== 59
        ? "css"
        : ekstensi[id] || "txt");
  const panduan: Record<number, string> = {
    5: "Array objek JSON",
    6: "CSV dengan header",
    13: "String JSON",
    48: "Judul halaman",
    51: "Pemilik hak cipta",
    52: "Nama proyek",
    61: "Radius dalam px, pisahkan dengan spasi",
    63: "Kecerahan (%)",
    65: "Detik Unix atau ISO",
    66: "Tanggal awal (ISO)",
    67: "ISO • default UTC",
    68: "ISO • default UTC",
    69: "Detik",
    71: "Menit jam tanggal bulan hari",
    72: "Detik",
    81: "Teks uji • maks. 1.000 kecocokan",
    82: "Kode atau frasa",
    83: "Ekstensi atau MIME",
    84: "Nama tag",
    91: "Data URL atau Base64",
    96: "CSV • pratinjau 500 baris",
  };
  return (
    <>
      <div className="rata judul-alat">
        <IkonAlat alat={alat} />
        <div className="mr-auto">
          <h1>{alat.nama}</h1>
          <p>{alat.deskripsi}</p>
        </div>
        <div className="aksi">
          <Tanda alat={alat} jenis="pin" />
          <Tanda alat={alat} jenis="favorit" />
        </div>
      </div>
      {id === 71 && <Cron nilai={s} ubah={masukan} />}
      <div className="kontrol">
        {[53, 54, 56, 57, 58, 59, 60, 62].includes(id) && (
          <Preset
            id={id}
            ubah={masukan}
            atur={(nilai) => atur({ ...o, ...nilai })}
          />
        )}
        {Object.entries(bidang(id)).map(([k, v]) => {
          const set = (nilai: string) => atur({ ...o, [k]: nilai });
          return (
            <label key={k}>
              {k}
              {v.includes("|") ? (
                <select value={o[k]} onChange={(e) => set(e.target.value)}>
                  {v.split("|").map((z) => (
                    <option key={z}>{z}</option>
                  ))}
                </select>
              ) : ["Skema", "Pembanding"].includes(k) ? (
                <textarea value={o[k]} onChange={(e) => set(e.target.value)} />
              ) : (
                <input
                  type={["Latar", "Akhir"].includes(k) ? "color" : "text"}
                  value={o[k]}
                  onChange={(e) => set(e.target.value)}
                />
              )}
            </label>
          );
        })}
        {(id <= 15 || (id >= 75 && id <= 79)) && (
          <label>
            Indentasi
            <select
              value={p.spasi}
              onChange={(e) => ubah({ spasi: e.target.value === "2" ? 2 : 4 })}
            >
              <option value="2">2 spasi</option>
              <option value="4">4 spasi</option>
            </select>
          </label>
        )}
        {desain && ![61, 63].includes(id) && (
          <label>
            Warna
            <input
              type="color"
              value={/^#[a-f0-9]{6}$/i.test(s) ? s : "#64d8c4"}
              onChange={(e) =>
                masukan(
                  id === 55
                    ? "rgb(" +
                        e.target.value
                          .slice(1)
                          .match(/../g)!
                          .map((n) => parseInt(n, 16))
                          .join(", ") +
                        ")"
                    : e.target.value,
                )
              }
            />
          </label>
        )}
        {!otomatisasi && (
          <>
            <button
              onClick={() => {
                atur(bawaan(id));
                masukan(contoh(id));
              }}
            >
              <FileText />
              Contoh
            </button>
            <input
              hidden
              ref={file}
              type="file"
              accept={fileFoto ? "image/*" : undefined}
              onChange={(e) => {
                muat(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <button onClick={() => file.current?.click()}>
              <Upload />
              Unggah
            </button>
          </>
        )}
        <button
          onClick={() => {
            atur(bawaan(id));
            masukan("");
            jalankan((v) => v + 1);
          }}
        >
          <Eraser />
          Reset
        </button>
        <button
          className="primer"
          disabled={!otomatisasi && !s}
          onClick={() => jalankan((v) => v + 1)}
        >
          <Play />
          {otomatisasi ? "Buat ulang" : "Proses"}
        </button>
      </div>
      <div className={"meja " + (otomatisasi ? "tunggal" : "")}>
        {!otomatisasi && (
          <section
            onDragOver={(e) => e.preventDefault()}
            onDropCapture={(e) => {
              e.preventDefault();
              e.stopPropagation();
              muat(e.dataTransfer.files[0]);
            }}
          >
            <div className="bilah">
              {panduan[id] || "Masukan"}
              <small>
                {simpan
                  ? "Draf lokal"
                  : s.length.toLocaleString("id-ID") + " karakter"}
              </small>
            </div>
            {fileFoto ? (
              <button className="unggah" onClick={() => file.current?.click()}>
                {s.startsWith("data:image/") ? (
                  <img src={s} alt="Sumber" />
                ) : (
                  "Pilih atau letakkan gambar di sini • maks. 10 MB"
                )}
              </button>
            ) : siap && s.length <= 100000 ? (
              <Suspense fallback="Memuat editor…">
                <Editor nilai={s} ubah={masukan} id={id} />
              </Suspense>
            ) : (
              <textarea
                aria-label="Masukan"
                value={s}
                onChange={(e) => masukan(e.target.value)}
              />
            )}
          </section>
        )}
        <section>
          <div className="bilah">
            {md || desain ? "Pratinjau" : "Hasil"}
            <div className="aksi">
              {!jam && (
                <>
                  <button
                    disabled={!hasil}
                    title="Salin hasil"
                    onClick={async () => {
                      try {
                        const isi = md ? sanitasi(hasil) : hasil;
                        await navigator.clipboard.writeText(isi);
                        pesan("Hasil disalin");
                      } catch {
                        pesan("Akses papan klip ditolak");
                      }
                    }}
                  >
                    <Copy />
                  </button>
                  <button
                    disabled={!hasil}
                    title="Unduh hasil"
                    onClick={async () =>
                      unduh(md ? sanitasi(hasil) : hasil, nama, gambarJadi)
                    }
                  >
                    <Download />
                  </button>
                </>
              )}
            </div>
          </div>
          <div className="keluaran" data-testid="hasil" aria-busy={sibuk}>
            {galat ? (
              <p role="alert">{galat}</p>
            ) : sibuk ? (
              <p>Memproses…</p>
            ) : !hasil ? (
              <p>{s ? "Hasil kosong" : "Masukkan data atau pilih Contoh."}</p>
            ) : jam ? (
              <Jam key={hasil} detik={+hasil} />
            ) : gambarJadi ? (
              <>
                <img src={hasil} alt="Hasil konversi" />
                <p>
                  {Math.round(hasil.length * 0.75).toLocaleString("id-ID")} byte
                  (perkiraan)
                </p>
              </>
            ) : id === 4 ? (
              <Pohon nilai={JSON.parse(hasil)} />
            ) : id === 96 ? (
              <Tabel isi={hasil} />
            ) : id === 74 ? (
              <ModeBaca isi={sanitasi(hasil)} anak={<Markdown isi={hasil} />} />
            ) : md ? (
              <Markdown isi={hasil} />
            ) : desain ? (
              <>
                <Desain id={id} s={s} o={o} hasil={hasil} />
                <pre>{hasil}</pre>
              </>
            ) : hasil.length > 100000 ? (
              <textarea aria-label="Hasil" readOnly value={hasil} />
            ) : (
              <Suspense fallback="Menampilkan…">
                <Editor nilai={hasil} id={id} />
              </Suspense>
            )}
          </div>
        </section>
      </div>
      <p className="catatan">
        {foto
          ? "Gambar diproses di perangkat ini. Ekspor kanvas meratakan animasi dan melepas metadata."
          : otomatisasi
            ? "Hasil dibuat secara lokal."
            : "Pemrosesan otomatis aktif. " +
              (simpan
                ? "Draf disimpan di browser ini."
                : "Masukan tidak disimpan sebagai draf.")}
      </p>
    </>
  );
}
