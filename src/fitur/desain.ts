import warna from "tinycolor2";
import { angka, pastikan, type Opsi } from "./opsi";
export function desain(id: number, s: string, o: Opsi) {
  if (id === 61) {
    const sudut = s.trim().split(/\s+/);
    pastikan(sudut.length <= 4, "Maksimal empat nilai radius");
    return (
      "border-radius: " +
      sudut.map((n) => angka(n, 0, 999) + "px").join(" ") +
      ";"
    );
  }
  if (id === 63)
    return (
      "filter: brightness(" +
      angka(s, 0, 500) +
      "%) contrast(" +
      angka(o.Kontras, 0, 500) +
      "%) blur(" +
      angka(o.Blur, 0, 50) +
      "px);"
    );
  const c = warna(s),
    hex = c.toHexString();
  pastikan(c.isValid() && c.getAlpha() === 1, "Gunakan warna solid yang valid");
  if (id === 54)
    pastikan(
      /^#?([\da-f]{3}|[\da-f]{6})$/i.test(s.trim()),
      "Gunakan HEX tiga atau enam digit",
    );
  if (id === 55)
    pastikan(
      /^rgb\(\s*\d+(\s*[, ]\s*\d+){2}\s*\)$/i.test(s.trim()) &&
        s.match(/\d+/g)?.every((n) => +n <= 255),
      "Gunakan rgb(0, 0, 0) dengan nilai 0–255",
    );
  switch (id) {
    case 53:
      return [hex, c.toRgbString(), c.toHslString()].join("\n");
    case 54:
      return c.toRgbString();
    case 55:
      return hex;
    case 56:
      return c.toHslString();
    case 57:
      return [40, 20, 0, -15, -30]
        .map(
          (n, i) =>
            "--warna-" +
            (i * 200 + 100) +
            ": " +
            warna(hex).lighten(n).toHexString() +
            ";",
        )
        .join("\n");
    case 58: {
      const mulai = angka(o.Mulai, 0, 100);
      pastikan(warna(o.Akhir).isValid(), "Warna akhir tidak valid");
      return (
        "background: linear-gradient(" +
        angka(o.Sudut, -360, 360) +
        "deg, " +
        hex +
        " " +
        mulai +
        "%, " +
        warna(o.Akhir).toHexString() +
        " " +
        angka(o.Selesai, mulai, 100) +
        "%);"
      );
    }
    case 59: {
      pastikan(
        warna(o.Latar).isValid() && warna(o.Latar).getAlpha() === 1,
        "Latar tidak valid",
      );
      const r = warna.readability(c, o.Latar);
      return (
        r.toFixed(2) +
        ":1\n" +
        ["AA besar", "AA normal / AAA besar", "AAA normal"]
          .map((k, i) => k + " • " + (r >= [3, 4.5, 7][i] ? "Lulus" : "Gagal"))
          .join("\n")
      );
    }
    case 60:
      return (
        "box-shadow: " +
        [
          angka(o.X),
          angka(o.Y),
          angka(o.Blur, 0, 500),
          angka(o.Sebaran, -500, 500),
        ]
          .map((n) => n + "px")
          .join(" ") +
        " " +
        hex +
        ";"
      );
    default: {
      const sisi = {
        Atas: "bottom",
        Bawah: "top",
        Kiri: "right",
        Kanan: "left",
      }[o.Arah];
      return (
        "width: 0; height: 0; border: " +
        angka(o.Ukuran, 1, 150) +
        "px solid transparent; border-" +
        sisi +
        "-color: " +
        hex +
        ";"
      );
    }
  }
}
