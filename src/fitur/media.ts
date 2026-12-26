import { angka, pastikan, type Opsi } from "./opsi";
import bersih from "dompurify";
export function sanitasi(html: string) {
  return bersih.sanitize(html, {
    USE_PROFILES: { html: true },
    FORBID_TAGS: [
      "style",
      "img",
      "video",
      "audio",
      "source",
      "form",
      "input",
      "button",
      "link",
    ],
    FORBID_ATTR: ["style", "src", "srcset", "href", "poster", "id", "name"],
  });
}
export function sumber(s: string) {
  if (s.trim().startsWith("<")) {
    const svg = bersih.sanitize(s, {
      USE_PROFILES: { svg: true, svgFilters: true },
      FORBID_TAGS: ["style", "image", "use", "foreignObject", "animate", "set"],
      FORBID_ATTR: ["style", "href", "xlink:href"],
    });
    pastikan(svg.trim().startsWith("<svg"), "Masukkan dokumen SVG");
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  const url = s.trim().replace(/\s/g, "");
  pastikan(
    /^data:image\/(png|webp|jpeg|gif|svg\+xml|avif|bmp);base64,[\w+/]+=*$/i.test(
      url,
    ),
    "Gunakan data URL gambar Base64 yang valid",
  );
  return url;
}
export async function media(id: number, s: string, o: Opsi) {
  const kanvas = document.createElement("canvas");
  if (id === 44) {
    pastikan(s.length <= 3000, "Teks QR terlalu panjang");
    return (await import("qrcode")).default.toDataURL(s, {
      width: angka(o.Lebar, 100, 2048),
      margin: 4,
    });
  }
  if (id === 45) {
    pastikan(/^[ -~]{1,120}$/.test(s), "Gunakan 1–120 karakter ASCII cetak");
    (await import("jsbarcode")).default(kanvas, s, { format: "CODE128" });
    return kanvas.toDataURL();
  }
  const url = sumber(
    id === 91 && !s.trim().startsWith("data:")
      ? "data:image/png;base64," + s
      : s,
  );
  const foto = new Image();
  foto.src = url;
  await foto.decode();
  if (id === 64 || id === 90) return url;
  kanvas.width = id === 93 ? angka(o.Lebar, 1, 8192) : foto.naturalWidth;
  kanvas.height = Math.max(
    1,
    Math.round((foto.naturalHeight * kanvas.width) / foto.naturalWidth),
  );
  pastikan(
    kanvas.width * kanvas.height <= 24000000 &&
      Math.max(kanvas.width, kanvas.height) <= 16384,
    "Dimensi gambar terlalu besar",
  );
  const ctx = kanvas.getContext("2d")!;
  if (o.Format === "jpeg") {
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, kanvas.width, kanvas.height);
  }
  ctx.drawImage(foto, 0, 0, kanvas.width, kanvas.height);
  return kanvas.toDataURL(
    "image/" + (o.Format || "png"),
    angka(o.Kualitas || "92", 1, 100) / 100,
  );
}
