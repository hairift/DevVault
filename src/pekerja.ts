import { proses } from "./fitur/proses";
self.onmessage = async ({ data }) => {
  try {
    const hasil = await proses(data.id, data.s, data.o, data.spasi);
    if (hasil.length > 2000000) throw new Error("Hasil terlalu panjang");
    self.postMessage({ hasil });
  } catch (e) {
    self.postMessage({ galat: "Periksa masukan. " + String(e).slice(0, 600) });
  }
};
