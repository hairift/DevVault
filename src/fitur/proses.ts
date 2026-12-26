import { otomatis, angka, pastikan, type Opsi } from "./opsi";

import { teks } from "./teks";
import { generator } from "./generator";
import { desain } from "./desain";

import { kode } from "./kode";

export async function proses(
  id: number,
  s: string,
  o: Opsi,
  spasi = 2,
): Promise<string> {
  pastikan(s.length <= 500000, "Batas teks 500.000 karakter");
  pastikan(
    otomatis.includes(id) || (s.length && ((id >= 16 && id <= 40) || s.trim())),
    "Masukkan data terlebih dahulu",
  );
  if (id <= 15 || id === 96)
    return (await import("./data")).data(id, s, o, spasi);
  if (id <= 40 || id === 80) return teks(id, s, o);
  if (id <= 52) return generator(id, s, o);
  if (id <= 63) return desain(id, s, o);
  if (id <= 72) return (await import("./waktu")).waktu(id, s.trim(), o);
  if (id <= 86) return kode(id, s, o, spasi);
  if (id === 87) {
    const awalan: Record<string, string> = {
      "2": "0b",
      "8": "0o",
      "10": "",
      "16": "0x",
    };
    pastikan(/^-?[\da-f]+$/i.test(s) && s.length <= 4096);
    pastikan(o.Basis !== "10" || /^-?\d+$/.test(s));
    const n =
      BigInt(awalan[o.Basis] + s.replace(/^-/, "")) *
      (s.startsWith("-") ? -1n : 1n);
    return [2, 8, 10, 16]
      .map((b) => "Basis " + b + "    " + n.toString(b))
      .join("\n");
  }
  if (id === 88) {
    const { default: konversi } = await import("convert-units");
    const v = konversi(angka(s, -1e15, 1e15, false));
    const unit = v.possibilities(),
      a = unit.find((k) => k === o.Dari),
      b = unit.find((k) => k === o.Ke);
    pastikan(
      a && b,
      "Satuan tidak dikenal. Pilihan tersedia • " + unit.join(", "),
    );
    return v.from(a).to(b) + " " + b;
  }
  const skala: Record<string, number> = {
    B: 1,
    KB: 1e3,
    MB: 1e6,
    GB: 1e9,
    TB: 1e12,
    KiB: 1024,
    MiB: 1024 ** 2,
    GiB: 1024 ** 3,
    TiB: 1024 ** 4,
  };
  const byte = angka(s, 0, 1e15, false) * skala[o.Dari];
  return Object.entries(skala)
    .map(([k, v]) => byte / v + " " + k)
    .join("\n");
}
