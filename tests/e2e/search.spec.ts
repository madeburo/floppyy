import { expect, test, type Page } from "@playwright/test";

const origin = "https://www.floppyy.com";
const guide = "/windows-98-online";

async function checkPage(page: Page, path: string) {
  const response = await page.goto(path);
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/Windows 98 Online.*Floppyy/);
  await expect(page.locator("h1")).toBeVisible();
  await expect(page.locator("meta[name=description]")).toHaveAttribute("content", /Windows 98/);
  await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", /^index, follow/);
  for (const [tag, attribute] of [["link[rel=canonical]", "href"], ['meta[property="og:url"]', "content"]]) {
    const value = await page.locator(tag).getAttribute(attribute);
    expect(new URL(value!).href).toBe(origin + path);
  }
  const json = await page.locator('script[type="application/ld+json"]').textContent();
  return JSON.parse(json!);
}

test.describe("Public HTML", () => {
  test.use({ javaScriptEnabled: false });

  test("the desktop and the guide are linked and readable without JavaScript", async ({ page }) => {
    const home = await checkPage(page, "/");
    const app = home["@graph"].find((item: { "@type": string }) => item["@type"] === "WebApplication");
    expect(app.name).toBe("Floppyy");
    await expect(page.getByText(/free Windows 98 desktop simulator/)).toBeVisible();
    await expect(page.getByRole("link")).toHaveAttribute("href", guide);

    const info = await checkPage(page, guide);
    expect(info.about["@id"]).toBe(app["@id"]);
    expect(info["@id"]).toBe(app.subjectOf["@id"]);
    await expect(page.getByRole("heading", { name: "Is Floppyy a Windows 98 emulator?" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Open desktop" })).toHaveAttribute("href", "/");
    expect(await page.locator("main").evaluate(el => el.scrollWidth - el.clientWidth)).toBe(0);
  });

  test("robots and sitemap only advertise the two public pages", async ({ request, page }) => {
    const robots = await request.get("/robots.txt");
    expect(await robots.text()).toContain(`Sitemap: ${origin}/sitemap.xml`);
    const sitemap = await request.get("/sitemap.xml");
    const xml = await sitemap.text();
    expect(await page.evaluate(source => {
      const doc = new DOMParser().parseFromString(source, "application/xml");
      return [...doc.querySelectorAll("loc")].map(el => el.textContent);
    }, xml)).toEqual([origin + "/", origin + guide]);
    expect((await page.goto("/missing-page"))?.status()).toBe(404);
    await expect(page.locator("meta[name=robots]")).toHaveAttribute("content", "noindex");
    await expect(page.locator("link[rel=canonical]")).toHaveCount(0);
  });
});

test("the guide is reachable after boot without navigating away from the desktop", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "About this desktop" }).click();
  const info = page.getByRole("dialog", { name: "About this desktop" });
  await expect(info.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(info.getByRole("link")).toHaveAttribute("href", guide);
  await expect(info.getByRole("link")).toHaveAttribute("target", "_blank");
  await info.getByRole("button", { name: "Close" }).click();
  await expect(info).toBeHidden();
});

for (const app of ["Minesweeper", "Solitaire", "Paint"]) {
  test(`the guide starts ${app} on the desktop`, async ({ page }) => {
    await page.goto(guide);
    await page.getByRole("link", { name: app }).click();
    await expect(page.getByRole("dialog", { name: new RegExp(app + "$") })).toBeVisible({ timeout: 30_000 });
  });
}
