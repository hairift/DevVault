import { test, expect, type Page } from "@playwright/test";
import paket from "../../package.json" with { type: "json" };
import AxeBuilder from "@axe-core/playwright";
const nomorVersi = paket.version;
async function siap(page: Page, rute = "/") {
  await page.goto(rute);
  await page.waitForFunction(() => !!localStorage.getItem("devvault"));
  await page.evaluate(() => document.fonts.ready);
}
async function foto(page: Page, nama: string) {
  if (process.env.FOTO) {
    await page.mouse.move(0, 0);
    await page.waitForTimeout(250);
    await page.screenshot({ path: "docs/screenshot/" + nama + ".png" });
  }
}
async function akses(page: Page) {
  const hasil = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect
    .soft(
      hasil.violations.map((a) => [
        a.id,
        a.nodes.slice(0, 2).map((b) => [b.target, b.failureSummary]),
      ]),
    )
    .toEqual([]);
}
test("dashboard dan aksesibilitas dua tema", async ({ page }) => {
  await siap(page);
  await foto(page, "dashboard-desktop");
  await akses(page);
  await page.getByTitle("Ganti tema").click();
  await foto(page, "dashboard-light");
  await akses(page);
  await page.reload();
  await expect(page.locator(".terang")).toBeVisible();
  await page.getByTitle("Ganti tema").click();
  await page.getByTitle("Tampilan daftar").click();
  await foto(page, "dashboard-dark");
  await page.keyboard.press("Control+k");
  await page.getByPlaceholder("Cari alat atau fungsi…").fill("json");
  await foto(page, "command-palette");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/json-formatter/);
  await page.getByText("Contoh", { exact: true }).click();
  await expect(page.getByTestId("hasil")).toContainText("DevVault");
  await page.getByTitle("Salin hasil").click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain(
    "DevVault",
  );
  await page.getByTitle("Tambah favorit JSON Formatter").click();
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain(
    "DevVault",
  );
  await page.getByText("Reset", { exact: true }).click();
  await expect(page.getByTestId("hasil")).toContainText("Masukkan data");
  await page.locator("aside").getByTitle("Favorit").click();
  await expect(page.locator("article")).toHaveCount(1);
  await page.locator("aside").getByTitle("JSON & Data").click();
  await expect(page.locator("article")).toHaveCount(15);
});
test("impor ekspor preferensi", async ({ page }) => {
  await siap(page, "/pengaturan");
  await foto(page, "pengaturan");
  await akses(page);
  const unduhan = page.waitForEvent("download");
  await page.getByText("Ekspor", { exact: true }).click();
  const file = await (await unduhan).path();
  await page.getByLabel("Tema terang").check();
  await page.getByLabel("Berkas preferensi").setInputFiles(file);
  page.on("dialog", (d) => d.accept());
  await page.getByText("Impor", { exact: true }).click();
  await expect(page.getByLabel("Tema terang")).not.toBeChecked();
});
for (const width of [375, 768, 1024])
  test("responsif " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await siap(page);
    if (width === 375) await foto(page, "mobile-preview");
    if (width < 900) {
      await page.getByTitle("Buka menu").click();
      await page.locator("dialog[open]").getByTitle("Semua alat").click();
    } else await page.locator("aside").getByTitle("Semua alat").click();
    await expect(page.locator("article")).toHaveCount(96);
    for (const halaman of [
      "/",
      "/tools",
      "/tools/json-formatter",
      "/tools/css-gradient-generator",
      "/pengaturan",
    ]) {
      await page.goto(halaman);
      await page.waitForLoadState("networkidle");
      expect
        .soft(await page.evaluate(() => document.body.scrollWidth), halaman)
        .toBeLessThanOrEqual(width);
    }
  });
test("rute informasi dan 404", async ({ page }) => {
  for (const rute of [
    "/tentang",
    "/privasi",
    "/changelog",
    "/dokumentasi",
    "/kategori",
    "/terakhir-digunakan",
    "/tidak-ada",
    "/tools/unknown",
  ]) {
    await page.goto(rute);
    await expect(page.locator("h1").first()).toBeVisible();
    if (rute === "/tentang") {
      await expect(page.locator("h1")).toHaveText("Tentang DevVault");
      await expect(
        page.getByRole("link", { name: "Rilis v" + nomorVersi }),
      ).toHaveAttribute(
        "href",
        "https://github.com/hairift/DevVault/releases/tag/v" + nomorVersi,
      );
    }
    if (rute === "/changelog")
      await expect(page.locator("main h2").first()).toHaveText(nomorVersi);
    if (["/tentang", "/dokumentasi", "/changelog"].includes(rute)) {
      await expect(page.locator("main")).not.toContainText("\u2014");
    }
    if (rute.includes("tidak") || rute.includes("unknown"))
      await expect(page.locator("h1")).toContainText("404");
  }
});
test("draf hanya setelah izin, pemulihan dan penghapusan", async ({ page }) => {
  await siap(page, "/pengaturan");
  await page.getByLabel(/Simpan draf/).check();
  await page.goto("/tools/json-formatter");
  await page.getByText("Contoh", { exact: true }).click();
  await expect(page.getByTestId("hasil")).toContainText("DevVault");
  await page.reload();
  await expect(page.getByTestId("hasil")).toContainText("DevVault");
  await page.goto("/pengaturan");
  page.on("dialog", (d) => d.accept());
  await page.getByText("Hapus draf", { exact: true }).click();
  await expect(page.getByRole("status")).toHaveText("Draf dihapus");
  expect(
    await page.evaluate(() =>
      Object.keys(localStorage).filter((k) => k.startsWith("dv-draf-")),
    ),
  ).toHaveLength(0);
});
test("JSON luring sesudah aset tersimpan", async ({ page, context }) => {
  await siap(page);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await page.waitForFunction(() => !!navigator.serviceWorker.controller);
  await page.goto("/tools/json-formatter");
  await page.getByText("Contoh", { exact: true }).click();
  await expect(page.getByTestId("hasil")).toContainText("DevVault");
  await context.setOffline(true);
  await page.reload();
  await page.getByText("Contoh", { exact: true }).click();
  await expect(page.getByTestId("hasil")).toContainText("DevVault");
});
test("unggah JSON, galat, koreksi dan unduh", async ({ page }) => {
  await siap(page, "/tools/json-formatter");
  const input = page.locator("input[type=file]");
  const unggah = (isi: string) =>
    input.setInputFiles({
      name: "contoh.json",
      mimeType: "application/json",
      buffer: Buffer.from(isi),
    });
  await unggah("{");
  await expect(page.getByRole("alert")).toBeVisible();
  await unggah('{"nilai":123}');
  await expect(page.getByTestId("hasil")).toContainText("123");
  const file = page.waitForEvent("download");
  await page.getByTitle("Unduh hasil").click();
  expect((await file).suggestedFilename()).toBe("json-formatter.json");
});
test("cron dan filter di ponsel", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 844 });
  await siap(page);
  await page.getByLabel("Pilihan alat").selectOption("3");
  await expect(page.getByText(/Belum ada alat/)).toBeVisible();
  await page.goto("/tools/cron-expression-builder");
  await page.getByLabel("Jadwal").selectOption("*/15 * * * *");
  await expect(page.getByTestId("hasil")).toContainText("Asia/Jakarta");
});
