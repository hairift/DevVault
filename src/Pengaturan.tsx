import { useForm } from "@tanstack/react-form";
import { gunakan, awal, Penyimpanan, skema, unduh } from "./ruang";
export function Pengaturan() {
  const { p, ubah, pesan } = gunakan();
  const form = useForm({
    defaultValues: { file: null as File | null },
    onSubmit: async ({ value }) => {
      if (!value.file) return pesan("Pilih berkas JSON");
      try {
        if (value.file.size > 50000) throw Error();
        const data = skema.parse(JSON.parse(await value.file.text()));
        if (
          confirm(
            "Ganti preferensi dan statistik dengan data impor? Penyimpanan draf akan dinonaktifkan.",
          )
        ) {
          ubah({ ...data, draf: false });
          pesan("Preferensi diimpor");
        }
      } catch {
        pesan("Berkas preferensi tidak valid");
      }
    },
  });
  const opsi = {
    terang: "Tema terang",
    kecil: "Ringkas sidebar desktop",
    baris: "Tampilkan alat sebagai daftar",
    riwayat: "Catat riwayat dan jumlah kunjungan lokal",
    draf: "Simpan draf masukan teks di browser ini",
  };
  const hapus = () => new Penyimpanan(localStorage).hapusDraf();
  return (
    <div className="setelan">
      <h1>Pengaturan</h1>
      <p>
        Preferensi berlaku di browser ini. Hindari menyimpan draf berisi data
        rahasia.
      </p>
      {(Object.keys(opsi) as (keyof typeof opsi)[]).map((k) => (
        <label key={k}>
          {opsi[k]}
          <input
            type="checkbox"
            checked={p[k]}
            onChange={() => ubah({ [k]: !p[k] })}
          />
        </label>
      ))}
      <label>
        Indentasi editor
        <select
          value={p.spasi}
          onChange={(e) => ubah({ spasi: e.target.value === "2" ? 2 : 4 })}
        >
          <option value="2">2 spasi</option>
          <option value="4">4 spasi</option>
        </select>
      </label>
      <div className="kontrol">
        <button
          onClick={() => {
            if (confirm("Hapus semua draf?")) {
              hapus();
              pesan("Draf dihapus");
            }
          }}
        >
          Hapus draf
        </button>
        <button
          onClick={() => {
            if (confirm("Hapus riwayat dan statistik?"))
              ubah({ terakhir: [], hitung: {} });
          }}
        >
          Hapus riwayat
        </button>
      </div>
      <h2>Cadangan preferensi</h2>
      <p>
        Termasuk sematan, favorit dan riwayat. Isi draf tidak ikut diekspor.
      </p>
      <form
        className="kontrol"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <button
          type="button"
          onClick={() => unduh(JSON.stringify(p), "devvault.json")}
        >
          Ekspor
        </button>
        <form.Field name="file">
          {(kolom) => (
            <input
              type="file"
              accept=".json"
              aria-label="Berkas preferensi"
              onChange={(e) => kolom.handleChange(e.target.files?.[0] || null)}
            />
          )}
        </form.Field>
        <button type="submit">Impor</button>
      </form>
      <button
        onClick={() => {
          if (confirm("Reset preferensi, riwayat, favorit dan semua draf?")) {
            hapus();
            ubah(awal);
            pesan("Preferensi direset");
          }
        }}
      >
        Reset semua data lokal
      </button>
    </div>
  );
}
