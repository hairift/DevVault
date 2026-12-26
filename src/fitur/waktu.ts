import { DateTime, Duration } from "luxon";
import { CronExpressionParser } from "cron-parser";
import { angka, pastikan, type Opsi } from "./opsi";
export function waktu(id: number, s: string, o: Opsi) {
  if (id === 71) {
    const jadwal = CronExpressionParser.parse(s, { tz: o.Zona });
    return (
      o.Zona +
      "\n" +
      jadwal
        .take(5)
        .map((t) => DateTime.fromJSDate(t.toDate()).setZone(o.Zona).toISO())
        .join("\n")
    );
  }
  if (id === 72)
    return Duration.fromObject({ seconds: angka(s, 0, 1e12, false) })
      .shiftTo("days", "hours", "minutes", "seconds")
      .reconfigure({ locale: "id" })
      .toHuman();
  if (id === 69 || id === 70)
    return String(id === 69 ? angka(s, 1, 864000) : 0);
  const t =
    id === 65 && /^-?\d+(\.\d+)?$/.test(s)
      ? DateTime.fromSeconds(Number(s), { zone: "utc" })
      : DateTime.fromISO(s, { zone: "utc", setZone: true });
  pastikan(t.isValid, "Gunakan tanggal ISO yang valid");
  if (id === 65)
    return t.toUTC().toISO() + "\n" + t.toSeconds() + " detik Unix";
  if (id === 66) {
    const akhir = DateTime.fromISO(o.Hingga, { zone: "utc" });
    pastikan(akhir.isValid, "Tanggal akhir tidak valid");
    return (
      akhir.diff(t, "days").days +
      " hari\n" +
      akhir.diff(t, "hours").hours +
      " jam"
    );
  }
  if (id === 67) {
    const lokal = t.setZone(o.Zona);
    pastikan(o.Zona && lokal.isValid, "Zona IANA tidak valid");
    return lokal.toISO() + " • " + o.Zona;
  }
  pastikan(o.Format, "Masukkan pola tanggal");
  return t.setLocale("id").toFormat(o.Format);
}
