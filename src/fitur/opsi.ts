export type Opsi = Record<string, string>;
const kontrol: Record<number, Opsi> = {
  11: { Pembanding: '{"nama":"DevVault","versi":2}' },
  15: { Skema: '{"type":"object","required":["nama"]}' },
  18: {
    Gaya: "camelCase|snake_case|kebab-case|PascalCase|UPPER CASE|lower case|Title Case",
  },
  21: { Arah: "Naik|Turun" },
  23: { Jumlah: "3" },
  24: { Cari: "DevVault", Pengganti: "Nusantara" },
  28: { Paragraf: "3" },
  41: { Jumlah: "5" },
  42: { Minimum: "1", Maksimum: "100", Jumlah: "10" },
  43: {
    Panjang: "32",
    Alfabet: "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789",
  },
  44: { Lebar: "320" },
  47: { Paragraf: "3" },
  50: { Proyek: "Node.js|Python|Rust|Flutter|Java" },
  58: { Akhir: "#6659ee", Sudut: "125", Mulai: "0", Selesai: "100" },
  59: { Latar: "#10212a" },
  60: { X: "0", Y: "12", Blur: "26", Sebaran: "0" },
  62: { Ukuran: "48", Arah: "Atas|Bawah|Kiri|Kanan" },
  63: { Kontras: "110", Blur: "1" },
  66: { Hingga: "2026-09-10" },
  67: { Zona: "Asia/Jakarta" },
  68: { Format: "dd LLLL yyyy HH:mm ZZZZ" },
  71: { Zona: "Asia/Jakarta" },
  80: { Pembanding: "const versi = 2;" },
  27: { Pembanding: "Halo DevVault!" },
  81: { Pola: "[0-9]+", Flag: "gi" },
  85: { Dari: "px|rem|em", Ke: "rem|px|em", Root: "16", Induk: "16" },
  87: { Basis: "10|2|8|16" },
  88: { Dari: "km", Ke: "m" },
  89: { Dari: "MB|B|KB|GB|TB|KiB|MiB|GiB|TiB" },
  92: { Format: "png|jpeg|webp" },
  93: { Lebar: "640" },
  94: { Kualitas: "75", Format: "webp|jpeg" },
};
for (let i = 37; i <= 40; i++) kontrol[i] = { Arah: "Enkode|Dekode" };
export const bidang = (id: number) => kontrol[id] || {};
export const bawaan = (id: number) =>
  Object.fromEntries(
    Object.entries(bidang(id)).map(([k, v]) => [k, v.split("|")[0]]),
  );
const csv = "nama,versi\nDevVault,1\nReact,19",
  svg =
    '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160"><rect width="240" height="160" rx="20" fill="#183432"/><path d="M55 32h34l31 58 33-58h32l-65 103Z" fill="#61e1bb"/></svg>',
  md =
    "# DevVault\n\nToolkit **lokal** untuk pengembang.\n\n- Format JSON\n- Konversi data\n- Buat palet warna\n\n```ts\nconst versi = 1;\n```";
export const otomatis = [28, 41, 42, 43, 46, 47, 49, 50, 70];
export const gambar = (id: number) => id >= 90 && id <= 95;
export function contoh(id: number): string {
  const khusus: Record<number, string> = {
    5: '[{"nama":"DevVault","versi":1},{"nama":"React","versi":19}]',
    6: csv,
    8: "nama: DevVault\nversi: 1",
    10: '<alat id="1"><nama>DevVault</nama></alat>',
    13: JSON.stringify('{"nama":"DevVault"}'),
    32: "RGV2VmF1bHQ=",
    34: "Halo%20dunia",
    35: "<main>Halo</main>",
    36: "&lt;main&gt;",
    44: "https://github.com/hairift/DevVault",
    45: "DV-2026",
    48: "DevVault",
    51: "Nama Pemilik",
    52: "DevVault",
    55: "rgb(100, 216, 196)",
    61: "18 36 12 24",
    63: "115",
    64: svg,
    65: "1767225600",
    66: "2026-01-01",
    67: "2026-01-01T00:00:00Z",
    68: "2026-01-01T10:30:00Z",
    69: "60",
    71: "0 9 * * 1-5",
    72: "98765",
    73: md,
    74: md,
    75: "<main><p>Halo</p><p>DevVault</p></main>",
    76: ".panel{display:grid;gap:1rem}",
    77: 'const data={id:1,nama:"DevVault"}',
    78: "interface Data{id:number;nama:string}",
    79: "select id, nama from alat where aktif = true order by nama",
    80: "const versi = 1;",
    81: "DevVault 2026, versi 1.0",
    82: "404",
    83: "json",
    84: "article",
    85: "24",
    86: "#app .panel > button:hover",
    87: "255",
    88: "10",
    89: "128",
    95: svg,
    96: csv,
  };
  if (gambar(id) && id !== 95) return "data:image/svg+xml;base64," + btoa(svg);
  return (
    khusus[id] ??
    (otomatis.includes(id)
      ? ""
      : id <= 15
        ? '{"nama":"DevVault","versi":1,"aktif":true,"fitur":["JSON","CSV"]}'
        : id >= 53 && id <= 62
          ? "#64d8c4"
          : "Halo DevVault\nSelamat pagi\nHalo DevVault")
  );
}
export function pastikan(
  syarat: unknown,
  pesan = "Masukan tidak valid. Periksa format pada contoh.",
): asserts syarat {
  if (!syarat) throw new Error(pesan);
}
export function angka(
  s: string,
  min = -1000000000,
  max = 1000000000,
  bulat = true,
) {
  const n = Number(s);
  pastikan(
    s.trim() &&
      Number.isFinite(n) &&
      n >= min &&
      n <= max &&
      (!bulat || Number.isInteger(n)),
    "Gunakan angka " +
      (bulat ? "bulat " : "") +
      "antara " +
      min +
      " dan " +
      max,
  );
  return n;
}
