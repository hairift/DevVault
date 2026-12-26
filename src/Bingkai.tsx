import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { version as versi } from "../package.json";
import { useState, useEffect, useRef, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  LayoutDashboard,
  Blocks,
  Star,
  History,
  Settings,
  BookOpen,
  Info,
  PanelLeft,
  Sun,
  Moon,
  Search,
  ChevronRight,
  ShieldCheck,
  Menu,
  X,
  Keyboard,
  ChevronDown,
} from "lucide-react";
import { daftar, kategori, cari } from "./fitur/daftar";
import { awal, Penyimpanan, Ruang, type Preferensi } from "./ruang";
const menu = [
  ["/", "Dashboard", LayoutDashboard],
  ["/tools", "Semua alat", Blocks],
  ["/favorit", "Favorit", Star],
  ["/terakhir-digunakan", "Terakhir dipakai", History],
  ["/pengaturan", "Pengaturan", Settings],
  ["/dokumentasi", "Dokumentasi", BookOpen],
  ["/tentang", "Tentang", Info],
] as const;
export function Bingkai({ children }: { children: ReactNode }) {
  const { pathname, searchStr } = useLocation(),
    pergi = useNavigate();
  const [p, setP] = useState(awal),
    [siap, setSiap] = useState(false),
    [toast, pesan] = useState(""),
    [susut, lipat] = useState(false),
    [teks, ketik] = useState(""),
    [arah, pilih] = useState(0),
    [query] = useState(() => new QueryClient());
  const dialog = useRef<HTMLDialogElement>(null),
    panel = useRef<HTMLDialogElement>(null);
  const alat = daftar.find((a) => pathname === "/tools/" + a.slug);
  const judul =
    menu.find((m) => m[0] === pathname)?.[1] ??
    {
      "/kategori": "Kategori",
      "/changelog": "Catatan versi",
      "/privasi": "Privasi",
    }[pathname] ??
    "Halaman";
  function ubah(nilai: Partial<Preferensi>) {
    setP((lama) => ({ ...lama, ...nilai }));
  }
  function tandai(id: number, k: "pin" | "favorit") {
    const ada = p[k].includes(id);
    ubah({ [k]: ada ? p[k].filter((i) => i !== id) : [...p[k], id] });
    pesan(
      k === "pin"
        ? ada
          ? "Sematan dilepas"
          : "Disematkan di dashboard"
        : ada
          ? "Dihapus dari favorit"
          : "Ditambahkan ke favorit",
    );
  }
  function buka() {
    ketik("");
    pilih(0);
    dialog.current?.showModal();
  }
  useEffect(() => {
    try {
      setP(new Penyimpanan(localStorage).baca());
    } catch {
      pesan("Preferensi tidak bisa dibaca");
    }
    setSiap(true);
    if (import.meta.env.PROD && "serviceWorker" in navigator)
      navigator.serviceWorker
        .register("/sw.js")
        .catch(() => pesan("Mode luring tidak tersedia"));
    const pintas = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) {
        if (e.key.toLowerCase() === "k") {
          e.preventDefault();
          buka();
        }
        if (e.key === "b") {
          e.preventDefault();
          setP((v) => ({ ...v, kecil: !v.kecil }));
        }
      }
    };
    window.addEventListener("keydown", pintas);
    return () => window.removeEventListener("keydown", pintas);
  }, []);
  useEffect(() => {
    if (siap)
      try {
        new Penyimpanan(localStorage).simpan(p);
      } catch {
        pesan("Penyimpanan lokal tidak tersedia");
      }
  }, [p, siap]);
  useEffect(() => {
    panel.current?.close();
    dialog.current?.close();
    if (siap && alat)
      setP((v) =>
        v.riwayat
          ? {
              ...v,
              terakhir: [alat.id, ...v.terakhir.filter((i) => i !== alat.id)],
              hitung: { ...v.hitung, [alat.id]: (v.hitung[alat.id] || 0) + 1 },
            }
          : v,
      );
  }, [pathname, searchStr, siap, alat]);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => pesan(""), 2600);
      return () => clearTimeout(t);
    }
  }, [toast]);
  useEffect(() => {
    dialog.current
      ?.querySelector("[aria-current=true]")
      ?.scrollIntoView({ block: "nearest" });
  }, [arah, teks]);
  const hasil = cari(teks);
  function navigasi(seluler = false) {
    const tautan = ([to, nama, Ikon]: (typeof menu)[number]) => (
      <Link
        key={to}
        to={to}
        title={nama}
        className={pathname === to ? "aktif" : ""}
      >
        <Ikon />
        <span>{nama}</span>
        {to === "/tools" && <small>96</small>}
      </Link>
    );
    return (
      <nav
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) panel.current?.close();
        }}
      >
        <div className="merek">
          <Link to="/" aria-label="DevVault">
            <img width="34" height="34" alt="" src="/favicon.svg" />
            <strong>DevVault</strong>
          </Link>
          {seluler && (
            <button title="Tutup menu" onClick={() => panel.current?.close()}>
              <X />
            </button>
          )}
        </div>
        {menu.slice(0, 4).map(tautan)}
        <div className="label">
          <Link to="/kategori">Kategori</Link>
          <button
            title="Lipat kategori"
            aria-expanded={!susut}
            onClick={() => lipat(!susut)}
          >
            <ChevronDown className={susut ? "rotate-180" : ""} />
          </button>
        </div>
        {(!susut || p.kecil) &&
          kategori.map(({ nama, Ikon }, i) => (
            <Link
              key={nama}
              title={nama}
              to="/kategori"
              search={{ id: i }}
              className={
                alat?.kelompok === i ||
                (pathname === "/kategori" && searchStr === "?id=" + i)
                  ? "aktif"
                  : ""
              }
            >
              <Ikon />
              <span>{nama}</span>
              <small>{daftar.filter((a) => a.kelompok === i).length}</small>
            </Link>
          ))}
        <div className="label">Workspace</div>
        {menu.slice(4).map(tautan)}
        <div className="kaki">
          <Link to="/changelog" title="Catatan versi">
            <span>DevVault</span> <small>v{versi}</small>
          </Link>
        </div>
      </nav>
    );
  }
  return (
    <QueryClientProvider client={query}>
      <Ruang.Provider value={{ p, ubah, pesan, tandai, buka }}>
        <div
          className={[
            "app",
            p.terang ? "terang" : "",
            p.kecil ? "kecil" : "",
          ].join(" ")}
        >
          <aside>{navigasi()}</aside>
          <dialog aria-label="Menu navigasi" className="panel" ref={panel}>
            {navigasi(true)}
          </dialog>
          <div className="utama">
            <header>
              <button
                className="desktop"
                aria-expanded={!p.kecil}
                title="Ubah sidebar (Ctrl+B)"
                onClick={() => ubah({ kecil: !p.kecil })}
              >
                <PanelLeft />
              </button>
              <button
                className="seluler"
                title="Buka menu"
                onClick={() => panel.current?.showModal()}
              >
                <Menu />
              </button>
              <i />
              <Link to="/" className="jejak">
                Workspace
              </Link>
              <ChevronRight className="jejak" />
              <b>{alat?.nama ?? judul}</b>
              <div className="ml-auto flex items-center gap-2">
                {pathname !== "/" && (
                  <button title="Cari alat" onClick={buka}>
                    <Search />
                  </button>
                )}
                <Link to="/privasi" className="lokal">
                  <ShieldCheck />
                  Diproses lokal
                </Link>
                <i />
                <Link title="Pintasan keyboard" to="/dokumentasi">
                  <Keyboard />
                </Link>
                <button
                  title="Ganti tema"
                  onClick={() => ubah({ terang: !p.terang })}
                >
                  {p.terang ? <Moon /> : <Sun />}
                </button>
                <a
                  href="https://github.com/hairift/DevVault"
                  title="GitHub DevVault"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 .7a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.15c-3.2.69-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .7" />
                  </svg>
                </a>
              </div>
            </header>
            <main>{children}</main>
          </div>
          <dialog
            ref={dialog}
            aria-label="Pencarian alat"
            onClick={(e) => {
              if (e.target === dialog.current) dialog.current.close();
            }}
          >
            <div className="pencarian">
              <Search />
              <input
                autoFocus
                placeholder="Cari alat atau fungsi…"
                aria-label="Cari alat"
                value={teks}
                onChange={(e) => {
                  ketik(e.target.value);
                  pilih(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && hasil[arah]) {
                    dialog.current?.close();
                    pergi({
                      to: "/tools/$slug",
                      params: { slug: hasil[arah].slug },
                    });
                  }
                  if (e.key.startsWith("Arrow") && hasil.length) {
                    e.preventDefault();
                    pilih(
                      (arah + (e.key === "ArrowDown" ? 1 : -1) + hasil.length) %
                        hasil.length,
                    );
                  }
                }}
              />
              <button onClick={() => dialog.current?.close()}>Esc</button>
            </div>
            <div className="hasil">
              {hasil.map(({ slug, Ikon, nama, kelompok }, i) => (
                <Link
                  key={slug}
                  to="/tools/$slug"
                  params={{ slug }}
                  onClick={() => dialog.current?.close()}
                  aria-current={i === arah}
                >
                  <Ikon />
                  {nama}
                  <small>{kategori[kelompok].nama}</small>
                </Link>
              ))}
              {!hasil.length && (
                <p>Coba kata lain seperti “JSON” atau “warna”.</p>
              )}
            </div>
          </dialog>
          {toast && (
            <div role="status" className="toast">
              {toast}
            </div>
          )}
        </div>
      </Ruang.Provider>
    </QueryClientProvider>
  );
}
