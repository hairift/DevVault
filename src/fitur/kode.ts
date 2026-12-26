import { calculate } from "specificity";
import { angka, pastikan, type Opsi } from "./opsi";
export async function kode(id: number, s: string, o: Opsi, spasi: number) {
  if (id === 73 || id === 74)
    return (await import("marked")).marked.parse(s, { async: false });
  if (id >= 75 && id <= 78) {
    const { format } = await import("prettier/standalone");
    const plugins =
      id === 75
        ? [await import("prettier/plugins/html")]
        : id === 76
          ? [await import("prettier/plugins/postcss")]
          : [
              await import("prettier/plugins/babel"),
              await import("prettier/plugins/estree"),
              await import("prettier/plugins/typescript"),
            ];
    return format(s, {
      parser: ["html", "css", "babel", "typescript"][id - 75],
      plugins,
      tabWidth: spasi,
    });
  }
  if (id === 79)
    return (await import("sql-formatter")).format(s, { tabWidth: spasi });
  if (id === 81) {
    pastikan(o.Pola, "Masukkan pola");
    const pola = new RegExp(o.Pola, o.Flag),
      hasil = [];
    do {
      const m = pola.exec(s);
      if (!m) break;
      hasil.push({ indeks: m.index, cocok: m[0], grup: m.slice(1) });
      if (!m[0])
        pola.lastIndex += m.input.codePointAt(m.index)! > 65535 ? 2 : 1;
    } while (pola.global && hasil.length < 1000);
    return hasil.length
      ? JSON.stringify(hasil, null, spasi)
      : "Tidak ada kecocokan";
  }
  if (id <= 84) {
    const data =
      id === 82
        ? Object.entries((await import("statuses")).message).map(
            ([k, v]) => k + " " + v,
          )
        : id === 83
          ? Object.entries((await import("mime-db")).default).map(
              ([k, v]) => k + "  " + (v.extensions || []).join(", "),
            )
          : (await import("html-tags")).default.map(
              (t) =>
                "<" +
                t +
                ">  https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/" +
                t,
            );
    return (
      data
        .filter((v) => v.toLowerCase().includes(s.trim().toLowerCase()))
        .join("\n") || "Tidak ditemukan"
    );
  }
  if (id === 85) {
    const unit: Record<string, number> = {
      px: 1,
      rem: angka(o.Root, 1, 1000, false),
      em: angka(o.Induk, 1, 1000, false),
    };
    return (angka(s, -1e9, 1e9, false) * unit[o.Dari]) / unit[o.Ke] + o.Ke;
  }
  const { A, B, C } = calculate(s);
  return [A, B, C].join(", ") + "\nID • kelas, atribut, pseudo-class • elemen";
}
