import warna from "tinycolor2";
import { useEffect, useState, useMemo, type CSSProperties } from "react";
import {
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type SortingState,
} from "@tanstack/react-table";
import { sanitasi } from "./fitur/media";
import type { Opsi } from "./fitur/opsi";
export function Tabel({ isi }: { isi: string }) {
  const [urut, setUrut] = useState<SortingState>([]);
  const [kepala, ...baris] = useMemo<string[][]>(() => JSON.parse(isi), [isi]);
  const tabel = useReactTable<string[]>({
    data: baris,
    columns: kepala.map((nama, i) => ({
      id: String(i),
      header: nama,
      accessorFn: (b) => b[i],
    })),
    state: { sorting: urut },
    onSortingChange: setUrut,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });
  return (
    <table>
      <thead>
        <tr>
          {tabel.getAllColumns().map((k, i) => (
            <th key={k.id}>
              <button onClick={k.getToggleSortingHandler()}>
                {kepala[i] || i + 1}{" "}
                {k.getIsSorted() === "desc" ? "↓" : k.getIsSorted() ? "↑" : "↕"}
              </button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {tabel
          .getRowModel()
          .rows.slice(0, 500)
          .map((b) => (
            <tr key={b.id}>
              {b.original.map((v, i) => (
                <td key={i}>{v}</td>
              ))}
            </tr>
          ))}
      </tbody>
    </table>
  );
}
export function Pohon({
  nilai,
  nama = "root",
}: {
  nilai: unknown;
  nama?: string;
}) {
  const [buka, setBuka] = useState(nama === "root");
  if (!nilai || typeof nilai !== "object")
    return (
      <p>
        {nama} • {JSON.stringify(nilai)}
      </p>
    );
  return (
    <details open={buka} onToggle={(e) => setBuka(e.currentTarget.open)}>
      <summary>
        {nama} {Array.isArray(nilai) ? "[]" : "{}"} ({Object.keys(nilai).length}
        )
      </summary>
      {buka &&
        Object.entries(nilai).map(([k, v]) => (
          <Pohon key={k} nama={k} nilai={v} />
        ))}
    </details>
  );
}
export function Jam({ detik }: { detik: number }) {
  const [mulai, setMulai] = useState(0),
    [lalu, catat] = useState(0),
    [kini, setKini] = useState(0);
  const durasi = lalu + (mulai ? kini - mulai : 0),
    nilai = detik ? Math.max(0, detik * 1000 - durasi) : durasi;
  useEffect(() => {
    if (!mulai) return;
    const t = setInterval(() => setKini(Date.now()), 40);
    return () => clearInterval(t);
  }, [mulai]);
  useEffect(() => {
    if (nilai === 0 && detik && mulai) {
      setMulai(0);
      catat(detik * 1000);
    }
  }, [nilai, detik, mulai]);
  return (
    <div className="jam">
      <output>
        {[3600000, 60000, 1000, 10]
          .map((n, i) =>
            String(Math.floor(nilai / n) % [1000, 60, 60, 100][i]).padStart(
              2,
              "0",
            ),
          )
          .join(":")}
      </output>
      <button
        className="primer"
        onClick={() => {
          if (mulai) {
            catat(durasi);
            setMulai(0);
          } else {
            if (!nilai) catat(0);
            const t = Date.now();
            setKini(t);
            setMulai(t);
          }
        }}
      >
        {mulai ? "Jeda" : nilai === 0 && detik ? "Ulangi" : "Mulai"}
      </button>
      <button
        onClick={() => {
          catat(0);
          setMulai(0);
        }}
      >
        Reset
      </button>
    </div>
  );
}
export function Markdown({ isi }: { isi: string }) {
  return (
    <div
      className="prosa"
      dangerouslySetInnerHTML={{ __html: sanitasi(isi) }}
    />
  );
}
export function Desain({
  id,
  s,
  o,
  hasil,
}: {
  id: number;
  s: string;
  o: Opsi;
  hasil: string;
}) {
  const gaya: CSSProperties = {};
  if (id >= 58 && id !== 59)
    for (const bagian of hasil.split(";").filter(Boolean)) {
      const [k, v] = bagian.trim().split(": ");
      Object.assign(gaya, { [k.replace(/-./g, (m) => m[1].toUpperCase())]: v });
    }
  return (
    <div
      className="warna"
      style={{
        background: id === 59 ? warna(o.Latar).toHexString() : undefined,
      }}
    >
      {id === 57 ? (
        hasil
          .match(/#[0-9a-f]{6}/g)
          ?.map((c, i) => (
            <div
              key={i}
              style={{ background: c, flex: 1, height: 160 }}
              title={c}
            />
          ))
      ) : id === 59 ? (
        <strong style={{ color: warna(s).toHexString() }}>DevVault Aa</strong>
      ) : (
        <div
          style={{
            width: id === 58 ? "100%" : 110,
            height: id === 58 ? 160 : 110,
            background: id <= 56 ? warna(s).toHexString() : "var(--aksen)",
            ...gaya,
          }}
        />
      )}
    </div>
  );
}
