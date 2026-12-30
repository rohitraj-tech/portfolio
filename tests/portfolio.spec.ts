import { expect, test as base } from "@playwright/test";

const origin = process.env.SITE_URL?.replace(/\/$/, "");
const paths = ["/", "/projects/resumelens-ai", "/projects/sketchboard"];
const profiles = ["https://github.com/rohitraj-tech", "https://linkedin.com/in/rohit-raj-sde"];

const test = base.extend<{ checkBrowser: void }>({
  checkBrowser: [async ({ page }, use) => {
    const failures: string[] = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error" || /hydration|did not match/i.test(message.text())) {
        failures.push(`${message.location().url} ${message.text()}`);
      }
    });
    page.on("response", (response) => {
      if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
    });
    await use();
    expect(failures).toEqual([]);
  }, { auto: true }],
});

test.beforeEach(async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Rohit Raj." })).toBeVisible();
  await expect(page.getByRole("link", { name: "View Projects" })).toBeVisible();
  await expect(page.locator("nav a").nth(1)).toHaveAttribute("href", profiles[0]);
  await expect(page.locator("nav a").nth(2)).toHaveAttribute("href", profiles[1]);
});

test("project navigation and repository links", async ({ page }) => {
  await page.getByRole("link", { name: "View Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  for (const [slug, repo] of [["resumelens-ai", "ResumeLens-ai"], ["sketchboard", "SketchBoard"]]) {
    const card = page.locator(`a[href="/projects/${slug}"]`);
    await card.focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(`/projects/${slug}`);
    await expect(page.getByRole("main").getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", `${profiles[0]}/${repo}`);
    await page.getByRole("link", { name: /Selected Projects/ }).click();
    await expect(page).toHaveURL(/#projects$/);
  }
  await page.getByRole("link", { name: "Rohit Raj" }).click();
  await expect(page).toHaveURL(/#overview$/);
  await page.getByRole("link", { name: "Scroll to projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
});

test("resume stays private and contact links are available", async ({ page, request }) => {
  await expect(page.getByText("Resume Coming Soon")).toBeVisible();
  await expect(page.locator("a[download]")).toHaveCount(0);
  expect((await request.get("/Rohit-Raj-Resume.pdf")).status()).toBe(404);
  await expect(page.getByRole("heading", { name: "About Me." })).toBeVisible();
  await expect(page.locator("#contact a").first()).toHaveAttribute("href", profiles[1]);
  const instagram = page.getByRole("link", { name: /Instagram/ });
  await expect(instagram).toHaveAttribute("href", "https://www.instagram.com/ig_alphasp/");
  await instagram.focus();
  await expect(instagram).toBeFocused();
  const email = page.getByRole("link", { name: "rajrohit77027@gmail.com" });
  await expect(email).toHaveAttribute("href", "mailto:rajrohit77027@gmail.com");
});

test("mobile menu, keyboard focus and reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(page.locator("html")).not.toHaveClass(/lenis/);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await expect(page.locator(".hero-orbit")).toHaveCSS("transform", "none");
  }
  await page.setViewportSize({ width: 390, height: 844 });
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Close" })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  const github = page.getByRole("link", { name: "GitHub" });
  await expect(github).toBeFocused();
  await expect(github).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(github).toBeHidden();
  await menu.click();
  await page.locator("main").click({ position: { x: 10, y: 350 } });
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("metadata, landmarks and accessible images", async ({ page }) => {
  const titles = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("navigation")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    const title = await page.title();
    titles.add(title);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /\S/);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /\S/);
    const canonical = page.locator('link[rel="canonical"]');
    if (origin) {
      await expect(canonical).toHaveAttribute("href", origin + path);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", origin + path);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", origin + "/social-card");
    } else {
      await expect(canonical).toHaveCount(0);
      await expect(page.locator('meta[property="og:url"]')).toHaveCount(0);
    }
    for (const image of await page.locator("main img").all()) {
      await expect(image).toHaveAttribute("alt", /\S/);
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    if (path === "/") {
      const person = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? "");
      expect(person).toMatchObject({ "@type": "Person", name: "Rohit Raj", jobTitle: "Software Developer", sameAs: profiles });
      expect(person.url).toBe(origin && origin + "/");
    }
  }
  expect(titles.size).toBe(paths.length);
});

test("crawler files, social image and production headers", async ({ request }) => {
  const home = await request.get("/");
  const headers = home.headers();
  expect(headers["x-powered-by"]).toBeUndefined();
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["content-security-policy"]).not.toContain("unsafe-eval");
  expect(headers["permissions-policy"]).toContain("camera=()");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  const robots = await request.get("/robots.txt");
  const sitemap = await request.get("/sitemap.xml");
  expect(robots.ok() && sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  const locations = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), match => match[1]);
  expect(locations).toEqual(origin ? paths.map(path => origin + path) : []);
  const rules = await robots.text();
  if (origin) expect(rules).toContain(origin + "/sitemap.xml");
  else expect(rules).not.toContain("Sitemap:");
  const social = await request.get("/social-card");
  expect(social.headers()["content-type"]).toContain("image/png");
  expect((await request.get("/projects/unknown")).status()).toBe(404);
});
