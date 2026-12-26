import { test, expect } from "@playwright/test";
import { daftar } from "../../src/fitur/daftar";
import { otomatis } from "../../src/fitur/opsi";
test.describe.configure({ mode: "parallel" });
for (const a of daftar)
  test(a.id + " " + a.nama, async ({ page }) => {
    const galat: string[] = [];
    page.on("pageerror", (e) => galat.push(e.message));
    page.on("console", (m) => {
      if (m.type() === "error") galat.push(m.text());
    });
    await page.goto("/tools/" + a.slug);
    await expect(page.locator("h1")).toHaveText(a.nama);
    await page.waitForFunction(() => !!localStorage.getItem("devvault"));
    if (!otomatis.includes(a.id))
      await page.getByText("Contoh", { exact: true }).click();
    const hasil = page.getByTestId("hasil");
    await expect(
      hasil
        .locator(".cm-line,img,pre,table,details,output,.prosa,[role=alert]")
        .first(),
    ).toBeVisible();
    await expect(hasil.locator("[role=alert]")).toHaveCount(0, {
      timeout: 600,
    });
    if (await hasil.locator("img").count())
      expect(
        await hasil
          .locator("img")
          .evaluate((n: HTMLImageElement) => n.naturalWidth),
      ).toBeGreaterThan(0);
    expect(galat).toEqual([]);
    if (process.env.FOTO) {
      const nama: Record<number, string> = {
        1: "json-formatter",
        18: "text-tools",
        57: "color-generator",
        44: "qr-generator",
        73: "markdown-editor",
      };
      if (nama[a.id]) {
        await page.mouse.move(0, 0);
        await page.waitForTimeout(400);
        await page.screenshot({
          path: "docs/screenshot/" + nama[a.id] + ".png",
        });
      }
    }
  });
