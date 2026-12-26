// @vitest-environment jsdom
import { it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import { Penyimpanan, awal, skema } from "../../src/ruang";
import { media, sanitasi, sumber } from "../../src/fitur/media";
import { bawaan, contoh } from "../../src/fitur/opsi";
import { Pohon, Tabel } from "../../src/Pratinjau";
it("preferensi dan draf terpisah", () => {
  const repo = new Penyimpanan(localStorage);
  repo.simpan({ ...awal, favorit: [1] });
  expect(repo.baca().favorit).toEqual([1]);
  expect(() => skema.parse({ ...awal, pin: [0] })).toThrow();
  localStorage.setItem("dv-draf-json", "rahasia");
  repo.hapusDraf();
  expect(localStorage.length).toBe(1);
});
it("pohon dan tabel", () => {
  const ui = render(<Pohon nilai={{ test: { anak: 1 } }} />);
  fireEvent.click(ui.getByText(/test/));
  ui.rerender(<Tabel isi='[["Nama"],["B"],["A"]]' />);
  fireEvent.click(ui.getByRole("button"));
  expect(ui.getAllByRole("cell")[0].textContent).toBe("A");
});
it("tolak konten aktif", () => {
  expect(
    sanitasi(
      '<script>alert(1)</script><img src="https://example.com"><b>teks</b>',
    ),
  ).toBe("<b>teks</b>");
  expect(
    decodeURIComponent(sumber('<svg onload="x()"><script>test</script></svg>')),
  ).not.toMatch(/script|onload/);
  expect(() => sumber("https://example.com")).toThrow();
});
for (const id of [44, 45, 64, 90, 91, 92, 93, 94, 95])
  it("media " + id, async () => {
    await expect(media(id, "", bawaan(id))).rejects.toThrow();
    const gambar = {
      decode: async () => {},
      naturalWidth: 30,
      naturalHeight: 20,
    };
    vi.stubGlobal(
      "Image",
      class {
        constructor() {
          return gambar;
        }
      },
    );
    const ctx = {
      drawImage: vi.fn(),
      clearRect: vi.fn(),
      createImageData: (w: number, h: number) => ({
        data: new Uint8Array(w * h * 4),
      }),
      putImageData: vi.fn(),
      measureText: () => ({ width: 10 }),
      save: vi.fn(),
      restore: vi.fn(),
      translate: vi.fn(),
      fillRect: vi.fn(),
      fillText: vi.fn(),
    };
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
      ctx as unknown as CanvasRenderingContext2D,
    );
    vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
      "data:image/png;base64,AA==",
    );
    try {
      expect(await media(id, contoh(id), bawaan(id))).toMatch(/^data:image/);
    } finally {
      vi.unstubAllGlobals();
      vi.restoreAllMocks();
    }
  });
