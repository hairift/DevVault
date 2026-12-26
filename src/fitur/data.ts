import { parse, stringify } from "yaml";
import Papa from "papaparse";
import { XMLParser, XMLBuilder, XMLValidator } from "fast-xml-parser";
import Ajv from "ajv";
import { beda } from "./beda";
import { pastikan, type Opsi } from "./opsi";

function tipe(x: unknown): string {
  if (x === null) return "null";
  if (Array.isArray(x))
    return (
      "Array<" + ([...new Set(x.map(tipe))].join(" | ") || "unknown") + ">"
    );
  if (typeof x === "object")
    return (
      "{ " +
      Object.entries(x)
        .map(([k, v]) => JSON.stringify(k) + ": " + tipe(v))
        .join("; ") +
      " }"
    );
  return typeof x;
}
export function data(id: number, s: string, o: Opsi, spasi: number) {
  const tulis = (v: unknown) => JSON.stringify(v, null, spasi);
  if (id === 6 || id === 96) {
    pastikan(s.trim(), "Masukkan CSV");
    const hasil = Papa.parse(s, { header: id === 6, skipEmptyLines: true });
    pastikan(
      !hasil.errors.length,
      "CSV tidak valid. " + hasil.errors[0]?.message,
    );
    if (id === 96)
      pastikan(
        Array.isArray(hasil.data[0]) && hasil.data[0].length <= 250,
        "Batas pratinjau 250 kolom",
      );
    return tulis(hasil.data);
  }
  if (id === 8) return tulis(parse(s, { maxAliasCount: 30 }));
  if (id === 10) {
    pastikan(
      !/<!DOCTYPE/i.test(s) && XMLValidator.validate(s) === true,
      "XML tidak valid atau memakai DTD",
    );
    return tulis(
      new XMLParser({ ignoreAttributes: false, parseTagValue: false }).parse(s),
    );
  }
  const x: unknown = JSON.parse(s);
  switch (id) {
    case 2:
      return "JSON valid";
    case 3:
      return JSON.stringify(x);
    case 5: {
      pastikan(
        Array.isArray(x) &&
          x.length &&
          x.every((a) => a && typeof a === "object" && !Array.isArray(a)),
        "Gunakan array berisi objek",
      );
      return Papa.unparse(
        x.map((a) =>
          Object.fromEntries(
            Object.entries(a).map(([k, v]) => [
              k,
              typeof v === "object" ? JSON.stringify(v) : v,
            ]),
          ),
        ),
        {
          columns: [...new Set(x.flatMap((a) => Object.keys(a)))],
          escapeFormulae: true,
        },
      );
    }
    case 7:
      return stringify(x);
    case 9: {
      pastikan(x !== null && typeof x === "object", "Gunakan objek atau array");
      const xml = new XMLBuilder({ format: true }).build({
        root: Array.isArray(x) ? { item: x } : x,
      });
      pastikan(
        XMLValidator.validate(xml) === true,
        "Nama properti tidak cocok untuk XML",
      );
      return xml;
    }
    case 11:
      return beda(tulis(x), tulis(JSON.parse(o.Pembanding)));
    case 12:
      return JSON.stringify(s);
    case 13:
      pastikan(
        typeof x === "string",
        "Masukkan string JSON beserta tanda kutip",
      );
      return tulis(JSON.parse(x));
    case 14:
      return "export type Data = " + tipe(x) + ";";
    case 15: {
      const cek = new Ajv({ allErrors: true }).compile(JSON.parse(o.Skema));
      return cek(x)
        ? "Sesuai skema"
        : "Tidak sesuai skema\n" +
            cek.errors
              ?.map((e) => (e.instancePath || "/") + " • " + e.message)
              .join("\n");
    }
    default:
      return tulis(x);
  }
}
