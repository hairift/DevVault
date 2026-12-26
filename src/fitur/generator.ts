import { angka, pastikan, type Opsi } from "./opsi";
import { encode } from "html-entities";
function acak(n: number) {
  const isi = new Uint32Array(1),
    batas = 2 ** 32 - (2 ** 32 % n);
  do {
    crypto.getRandomValues(isi);
  } while (isi[0] >= batas);
  return isi[0] % n;
}
export function generator(id: number, s: string, o: Opsi) {
  switch (id) {
    case 41:
      return Array.from({ length: angka(o.Jumlah, 1, 1000) }, () =>
        crypto.randomUUID(),
      ).join("\n");
    case 42: {
      const a = angka(o.Minimum),
        b = angka(o.Maksimum, a);
      return Array.from(
        { length: angka(o.Jumlah, 1, 10000) },
        () => a + acak(b - a + 1),
      ).join("\n");
    }
    case 43: {
      const huruf = [...new Set(o.Alfabet)];
      pastikan(huruf.length > 1, "Gunakan setidaknya dua karakter berbeda");
      return Array.from(
        { length: angka(o.Panjang, 1, 4096) },
        () => huruf[acak(huruf.length)],
      ).join("");
    }
    case 46: {
      const n = Date.now();
      return (
        Math.floor(n / 1000) +
        " detik\n" +
        n +
        " ms\n" +
        new Date(n).toISOString()
      );
    }
    case 48:
      return `<!doctype html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${encode(s)}</title>
</head>
<body>
  <main></main>
</body>
</html>`;
    case 49:
      return "*, *::before, *::after { box-sizing: border-box; }\nbody, h1, h2, h3, p, figure { margin: 0; }\nbody { min-height: 100vh; line-height: 1.5; }\nimg, video, svg { display: block; max-width: 100%; }\nbutton, input, textarea, select { font: inherit; }";
    case 50:
      return (
        ".env\n.env.*\n!.env.example\n.DS_Store\n*.log\n" +
        {
          "Node.js": "node_modules/\ndist/\ncoverage/\n.next/",
          Python: ".venv/\n__pycache__/\n*.pyc",
          Rust: "target/",
          Flutter: ".dart_tool/\nbuild/\n.flutter-plugins",
          Java: "target/\n*.class\n.gradle/\nbuild/",
        }[o.Proyek]
      );
    case 51:
      return `MIT License

Copyright (c) ${new Date().getFullYear()} ${s}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;
    default:
      return (
        "# " +
        s +
        "\n\n## Tentang\n\nJelaskan tujuan " +
        s +
        ".\n\n## Instalasi\n\n## Contoh penggunaan\n\n## Pengujian\n\n## Kontribusi\n\n## Lisensi"
      );
  }
}
