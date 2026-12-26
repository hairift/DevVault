import { it, expect } from "vitest";
import { cari, daftar } from "../../src/fitur/daftar";
import { proses } from "../../src/fitur/proses";
import { bawaan, contoh, gambar, otomatis } from "../../src/fitur/opsi";
const jalankan = (id: number, s = contoh(id), opsi = {}) =>
  proses(id, s, { ...bawaan(id), ...opsi });
it("96 slug unik", () =>
  expect(new Set(daftar.map((a) => a.slug)).size).toBe(96));
it("pencarian mendahulukan nama persis untuk semua alat", () => {
  for (const alat of daftar) expect(cari(alat.nama)[0]).toBe(alat);
});
for (const { id, nama } of daftar.filter(
  (a) => !gambar(a.id) && ![44, 45, 64].includes(a.id),
)) {
  it(nama, async () => {
    const hasil = await jalankan(id);
    expect(hasil.trim().length).toBeGreaterThan(0);
    expect(hasil).not.toMatch(/undefined|NaN|Invalid Date|Tidak ditemukan/);
    if (!otomatis.includes(id))
      await expect(jalankan(id, "")).rejects.toThrow();
  });
}
for (const id of [31, 33, 35, 37, 38, 39, 40])
  it("Unicode " + id, async () => {
    const asli = "Kopi ☕ 𐀀 Bali & < > 🎈",
      kode = await jalankan(id, asli);
    expect(
      await jalankan(id < 37 ? id + 1 : id, kode, { Arah: "Dekode" }),
    ).toBe(asli);
  });
for (const id of [
  1, 2, 3, 4, 5, 7, 9, 10, 11, 12, 13, 14, 15, 32, 34, 54, 55, 56, 60, 61, 65,
  66, 67, 68, 69, 71, 72, 77, 78, 85, 87, 88, 89,
])
  it("Tolak format salah " + id, async () => {
    await expect(jalankan(id, "%{")).rejects.toThrow();
  });
it("batas dan skema", async () => {
  await expect(jalankan(23, "abc", { Jumlah: "0" })).rejects.toThrow();
  await expect(jalankan(42, "", { Minimum: "101" })).rejects.toThrow();
  await expect(jalankan(81, "a", { Pola: "(" })).rejects.toThrow();
  await expect(jalankan(1, "x".repeat(500001))).rejects.toThrow();
  expect(await jalankan(15, "{}")).toMatch(/Tidak sesuai/);
  expect(await jalankan(59, "#000000", { Latar: "#ffffff" })).toContain(
    "21.00",
  );
  expect(await jalankan(22, "🇮🇩a")).toBe("a🇮🇩");
  expect(await jalankan(87, "FF", { Basis: "16" })).toContain("255");
  expect(
    await jalankan(42, "", { Minimum: "2", Maksimum: "2", Jumlah: "1" }),
  ).toBe("2");
  expect(await jalankan(3, '{ "a": 2 }')).toBe('{"a":2}');
  expect(await jalankan(65, "0")).toContain("1970-01-01");
  for (const Gaya of [
    "snake_case",
    "PascalCase",
    "Title Case",
    "lower case",
    "UPPER CASE",
    "kebab-case",
  ])
    expect(await jalankan(18, "Halo dunia", { Gaya })).toBeTruthy();
});
