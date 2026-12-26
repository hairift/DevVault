import { useState } from "react";
import type { Opsi } from "./fitur/opsi";
const jadwal: Record<string, string> = {
  "Setiap 15 menit": "*/15 * * * *",
  "Tiap tengah malam": "0 0 * * *",
  "Senin–Jumat pukul 09.00": "0 9 * * 1-5",
  "Awal bulan": "0 0 1 * *",
};
export function Cron({
  nilai,
  ubah,
}: {
  nilai: string;
  ubah: (s: string) => void;
}) {
  const bagian = nilai.trim().split(/\s+/);
  const isi = bagian.length === 5 ? bagian : ["0", "9", "*", "*", "1-5"];
  return (
    <div className="kontrol cron">
      <label>
        Jadwal
        <select
          value={Object.values(jadwal).includes(nilai) ? nilai : ""}
          onChange={(e) => ubah(e.target.value)}
        >
          <option value="" disabled>
            Pilih jadwal
          </option>
          {Object.entries(jadwal).map(([k, v]) => (
            <option key={v} value={v}>
              {k}
            </option>
          ))}
        </select>
      </label>
      {["Menit", "Jam", "Tanggal", "Bulan", "Hari"].map((nama, i) => (
        <label key={nama}>
          {nama}
          <input
            value={isi[i]}
            onChange={(e) => {
              const baru = [...isi];
              baru[i] = e.target.value.replace(/\s/g, "") || "*";
              ubah(baru.join(" "));
            }}
            onFocus={(e) => e.target.select()}
          />
        </label>
      ))}
    </div>
  );
}
export function Preset({
  id,
  ubah,
  atur,
}: {
  id: number;
  ubah: (s: string) => void;
  atur: (o: Opsi) => void;
}) {
  const palet = [
    ["Laguna", "#64d8c4", "#3462ab"],
    ["Senja", "#ffb277", "#db476a"],
    ["Anggrek", "#9e85ff", "#5230af"],
    ["Hutan", "#97db86", "#126451"],
  ];
  return (
    <label>
      Preset
      <select
        value=""
        onChange={(e) => {
          const [, warna, akhir] = palet[Number(e.target.value)];
          ubah(warna);
          if (id === 58) atur({ Akhir: akhir });
        }}
      >
        <option value="" disabled>
          Pilih warna
        </option>
        {palet.map(([nama], i) => (
          <option key={nama} value={i}>
            {nama}
          </option>
        ))}
      </select>
    </label>
  );
}
export function ModeBaca({
  isi,
  anak,
}: {
  isi: string;
  anak: React.ReactNode;
}) {
  const [kode, setKode] = useState(false);
  return (
    <>
      <button className="m-3 px-3" onClick={() => setKode(!kode)}>
        {kode ? "Tampilkan dokumen" : "Lihat HTML bersih"}
      </button>
      {kode ? <pre>{isi}</pre> : anak}
    </>
  );
}
