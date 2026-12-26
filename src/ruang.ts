import { createContext, useContext } from "react";
import { z } from "zod";
const id = z.number().int().min(1).max(96);
const pilihan = z
  .array(id)
  .max(96)
  .transform((a) => [...new Set(a)]);
export const skema = z.object({
  terang: z.boolean(),
  kecil: z.boolean(),
  baris: z.boolean(),
  riwayat: z.boolean(),
  draf: z.boolean(),
  spasi: z.union([z.literal(2), z.literal(4)]),
  pin: pilihan,
  favorit: pilihan,
  terakhir: pilihan,
  hitung: z.record(
    z.string().regex(/^[1-9]\d?$/),
    z.number().int().nonnegative(),
  ),
});
export type Preferensi = z.infer<typeof skema>;
export const awal: Preferensi = {
  terang: false,
  kecil: false,
  baris: false,
  riwayat: true,
  draf: false,
  spasi: 2,
  pin: [1, 31, 41, 57],
  favorit: [],
  terakhir: [],
  hitung: {},
};
export class Penyimpanan {
  constructor(private tempat: Storage) {}
  baca() {
    return skema.parse(
      JSON.parse(this.tempat.getItem("devvault") || "null") ?? awal,
    );
  }
  simpan(data: Preferensi) {
    this.tempat.setItem("devvault", JSON.stringify(data));
  }
  hapusDraf() {
    Object.keys(this.tempat)
      .filter((k) => k.startsWith("dv-draf-"))
      .forEach((k) => this.tempat.removeItem(k));
  }
}
export const Ruang = createContext<{
  p: Preferensi;
  ubah: (nilai: Partial<Preferensi>) => void;
  pesan: (s: string) => void;
  tandai: (id: number, k: "pin" | "favorit") => void;
  buka: () => void;
}>(null!);
export const gunakan = () => useContext(Ruang);
export function unduh(isi: string, nama: string, url = false) {
  const a = document.createElement("a");
  a.href = url
    ? isi
    : URL.createObjectURL(
        new Blob([isi], { type: "text/plain;charset=utf-8" }),
      );
  a.download = nama;
  a.click();
  if (!url) setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
