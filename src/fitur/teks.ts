import { encode, decode } from "html-entities";
import { beda } from "./beda";
import { angka, pastikan, type Opsi } from "./opsi";
const grafem = (s: string) =>
  Array.from(new Intl.Segmenter("id").segment(s), (v) => v.segment);
export function teks(id: number, s: string, o: Opsi) {
  const baris = s.split(/\r?\n/),
    kata = s.match(/[\p{L}\p{M}\d]+/gu) || [];
  switch (id) {
    case 16:
      return kata.length + " kata";
    case 17:
      return grafem(s).length + " karakter";
    case 18: {
      const bagian =
        s
          .replace(/(\p{Ll})(\p{Lu})/gu, "$1 $2")
          .toLowerCase()
          .match(/[\p{L}\p{M}\d]+/gu) || [];
      const besar = bagian.map((k) => k.charAt(0).toUpperCase() + k.slice(1));
      switch (o.Gaya) {
        case "snake_case":
          return bagian.join("_");
        case "kebab-case":
          return bagian.join("-");
        case "UPPER CASE":
          return s.toUpperCase();
        case "lower case":
          return s.toLowerCase();
        case "Title Case":
          return besar.join(" ");
        case "PascalCase":
          return besar.join("");
        default:
          return (bagian[0] || "") + besar.slice(1).join("");
      }
    }
    case 19:
      return [...new Set(baris)].join("\n");
    case 20:
      return baris.filter((b) => b.trim()).join("\n");
    case 21:
      return baris
        .sort(
          (a, b) =>
            a.localeCompare(b, "id", { numeric: true }) *
            (o.Arah === "Turun" ? -1 : 1),
        )
        .join("\n");
    case 22:
      return grafem(s).reverse().join("");
    case 23: {
      const n = angka(o.Jumlah, 1, 10000);
      pastikan(s.length * n <= 1000000, "Hasil melebihi satu juta karakter");
      return Array(n).fill(s).join("\n");
    }
    case 24:
      pastikan(o.Cari, "Isi teks yang dicari");
      pastikan(
        s.length +
          (s.split(o.Cari).length - 1) * (o.Pengganti.length - o.Cari.length) <=
          1000000,
        "Hasil melebihi satu juta karakter",
      );
      return s.replaceAll(o.Cari, () => o.Pengganti);
    case 25:
      return s.replace(/\s+/g, "");
    case 26:
      return s
        .normalize("NFKD")
        .toLowerCase()
        .replace(/\p{M}/gu, "")
        .replace(/[^\p{L}\d]+/gu, "-")
        .replace(/^-|-$/g, "");
    case 27:
    case 80:
      return beda(s, o.Pembanding);
    case 28:
    case 47:
      return Array(angka(o.Paragraf, 1, 500))
        .fill(
          id === 28
            ? "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
            : "Setiap perubahan dimulai dari satu ide. Tim kami merancang, menguji, dan memperbaiki pengalaman pengguna melalui percobaan kecil yang terukur.",
        )
        .join("\n\n");
    case 29:
      return [
        baris.length + " baris",
        kata.length + " kata",
        grafem(s).length + " karakter",
        new TextEncoder().encode(s).length + " byte",
      ].join("\n");
    case 30:
      return baris.map((b, i) => i + 1 + ". " + b).join("\n");
    case 31:
      return btoa(
        Array.from(new TextEncoder().encode(s), (n) =>
          String.fromCharCode(n),
        ).join(""),
      );
    case 32:
      return new TextDecoder("utf8", { fatal: true }).decode(
        Uint8Array.from(atob(s), (v) => v.charCodeAt(0)),
      );
    case 33:
      return encodeURIComponent(s);
    case 34:
      return decodeURIComponent(s);
    case 35:
      return encode(s);
    case 36:
      return decode(s);
    case 37:
      if (o.Arah === "Enkode")
        return [...s]
          .map(
            (c) =>
              "U+" +
              c.codePointAt(0)!.toString(16).toUpperCase().padStart(4, "0"),
          )
          .join(" ");
      return s
        .trim()
        .split(/\s+/)
        .map((c) => {
          pastikan(/^U\+[\da-f]{1,6}$/i.test(c));
          const n = parseInt(c.slice(2), 16);
          pastikan(n < 55296 || n > 57343);
          return String.fromCodePoint(n);
        })
        .join("");
    default: {
      const basis = id === 38 ? 16 : id === 39 ? 2 : 10;
      if (o.Arah === "Enkode")
        return Array.from(new TextEncoder().encode(s), (n) =>
          n
            .toString(basis)
            .padStart(basis === 2 ? 8 : basis === 16 ? 2 : 1, "0"),
        ).join(" ");
      const byte = s
        .trim()
        .split(/\s+/)
        .map((v) => {
          pastikan(
            (basis === 16
              ? /^[a-f\d]{1,2}$/i
              : basis === 2
                ? /^[01]{1,8}$/
                : /^\d{1,3}$/
            ).test(v) && parseInt(v, basis) <= 255,
            "Byte tidak valid",
          );
          return parseInt(v, basis);
        });
      return new TextDecoder("utf8", { fatal: true }).decode(
        new Uint8Array(byte),
      );
    }
  }
}
