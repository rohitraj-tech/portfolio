import { expect, test as base } from "@playwright/test";

const origin = process.env.SITE_URL?.replace(/\/$/, "");
const paths = ["/", "/projects/resumelens-ai", "/projects/sketchboard", "/projects/raagone"];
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
  const nav = page.getByRole("navigation");
  await expect(nav.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profiles[0]);
  await expect(nav.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", profiles[1]);
});

test("project flip responds to click, keyboard and touch", async ({ page, browser }) => {
  const card = page.getByRole("button", { name: /ResumeLens AI details/ });
  await card.click();
  await expect(card).toHaveAttribute("aria-expanded", "true");
  await card.click();
  await expect(card).toHaveAttribute("aria-expanded", "false");
  await card.focus();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Escape");
  await expect(card).toHaveAttribute("aria-expanded", "false");
  const mobile = await browser.newPage({ hasTouch: true, viewport: { width: 360, height: 800 }, reducedMotion: "reduce" });
  try {
    await mobile.goto(new URL("/#projects", page.url()).href);
    await mobile.getByRole("button", { name: /SketchBoard details/ }).tap();
    await mobile.locator("#projects a[href='/projects/sketchboard']").tap();
    await expect(mobile).toHaveURL(/projects\/sketchboard$/);
  } finally {
    await mobile.close();
  }
});

test("each flashcard reveals its answer and matching case study", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const cards = page.locator("#projects button[aria-controls]");
  await expect(cards).toHaveCount(4);
  for (const card of await cards.all()) {
    const slug = await card.getAttribute("aria-controls");
    const question = page.locator(`#${slug}-question`);
    await expect(question).toHaveText(/\?$/);
    await card.focus();
    await page.keyboard.press("Space");
    const answer = page.locator(`#${slug}`);
    await expect(answer.getByRole("heading")).toBeVisible();
    await expect(answer.getByRole("link")).toHaveAttribute("href", `/projects/${slug}`);
    await page.keyboard.press("Escape");
    await expect(card).toHaveAttribute("aria-expanded", "false");
  }
});

test("other projects stay collapsed until requested", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const list = page.locator("#projects details");
  const toggle = list.locator("summary");
  const links = list.getByRole("link");
  await expect(links).toHaveCount(0);
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(links).toHaveCount(21);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  await page.keyboard.press("Space");
  await expect(links).toHaveCount(0);
  await toggle.click();
  await links.first().click();
  await expect(page).toHaveURL("/projects/railflow");
});

test("project navigation and repository links", async ({ page }) => {
  await page.getByRole("link", { name: "View Projects" }).click();
  await expect(page).toHaveURL(/#projects$/);
  for (const [slug, repo] of [["resumelens-ai", "ResumeLens-ai"], ["sketchboard", "SketchBoard"]]) {
    const card = page.locator(`#projects a[href="/projects/${slug}"]`);
    await page.locator(`#projects button[aria-controls="${slug}"]`).click();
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
  await expect(page.getByRole("button", { name: "Close", exact: true })).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  const projects = page.getByRole("link", { name: "Projects", exact: true });
  await expect(projects).toBeFocused();
  await expect(projects).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(projects).toBeHidden();
  await menu.click();
  await page.mouse.click(10, 600);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("skip link, section navigation and project shortcuts", async ({ page }) => {
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  for (const label of ["About", "Projects", "Contact", "Skills"]) {
    await page.getByRole("navigation").getByRole("link", { name: label }).click();
    const id = label.toLowerCase();
    await expect(page).toHaveURL(`/#${id}`);
    await expect(page.locator(`#${id}`)).toBeInViewport();
  }
  await page.locator("#skills").getByRole("link", { name: "SketchBoard" }).first().click();
  await expect(page).toHaveURL("/projects/sketchboard");
  await page.setViewportSize({ width: 360, height: 720 });
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("navigation").getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL("/#contact");
  await expect(page.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  await expect(page.getByRole("button", { name: "Copy email" })).toBeInViewport();
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await page.getByRole("link", { name: "Contact me" }).click();
  await expect(page.locator("#contact")).toBeInViewport();
});

test("email copy writes the public address and handles denied access", async ({ page }) => {
  // Stub the OS clipboard so running this test preserves the user's clipboard.
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (value: string) => { document.body.dataset.copied = value; } },
      configurable: true,
    });
  });
  const button = page.getByRole("button", { name: "Copy email" });
  await button.click();
  await expect(page.locator("body")).toHaveAttribute("data-copied", "rajrohit77027@gmail.com");
  await expect(page.getByRole("status")).toHaveText("Email copied");
  await page.evaluate(() => {
    navigator.clipboard.writeText = async () => { throw new DOMException("Denied", "NotAllowedError"); };
  });
  await button.click();
  await expect(page.getByRole("status")).toHaveText(/manually/);
});

test("galleries, keyboard zoom, test reports and next project", async ({ page }) => {
  await page.goto(paths[1]);
  for (const [label, report] of [["Match analysis", "LOAD_TEST_RESULTS.md"], ["Light canvas", "TESTING.md"]]) {
    await expect(page.getByRole("link", { name: /Read the test report/ })).toHaveAttribute("href", new RegExp(report));
    const shot = page.getByRole("button", { name: label });
    await shot.click();
    await expect(shot).toHaveAttribute("aria-pressed", "true");
    const expand = page.getByRole("button", { name: "Expand screenshot" });
    await expand.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: label });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("img")).toHaveAttribute("alt", /Mock analysis|light mode/);
    await expect.poll(() => dialog.locator("img").evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    await dialog.getByRole("button", { name: "Actual size" }).click();
    await expect(dialog.getByRole("button", { name: "Fit image" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(expand).toBeFocused();
    await expect(dialog).toBeHidden();
    for (const width of [360, 390, 768, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 820 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    }
    await page.setViewportSize({ width: 360, height: 740 });
    await page.getByRole("link", { name: /Next project/ }).click();
  }
  await expect(page).toHaveURL(paths[3]);
});

test("metadata, landmarks and accessible images", async ({ page }) => {
  const titles = new Set<string>();
  const projectPaths = await page.locator("#projects a").evaluateAll(links =>
    links.map(link => link.getAttribute("href") ?? ""),
  );
  expect(projectPaths).toHaveLength(25);
  for (const path of ["/", ...projectPaths]) {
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
    for (const image of await page.locator("main img:visible").all()) {
      await expect(image).toHaveAttribute("alt", /\S/);
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
    }
    if (path === "/") {
      const person = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? "");
      expect(person).toMatchObject({ "@type": "Person", name: "Rohit Raj", jobTitle: "Software Developer", sameAs: [...profiles, "https://www.instagram.com/ig_alphasp/"] });
      expect(person.url).toBe(origin && origin + "/");
    }
  }
  expect(titles.size).toBe(projectPaths.length + 1);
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
  const cards = Array.from((await home.text()).matchAll(/href="(\/projects\/[^"]+)"/g), match => match[1]);
  expect(locations).toEqual(origin ? ["/", ...new Set(cards)].map(path => origin + path) : []);
  const rules = await robots.text();
  if (origin) expect(rules).toContain(origin + "/sitemap.xml");
  else expect(rules).not.toContain("Sitemap:");
  const social = await request.get("/social-card");
  expect(social.headers()["content-type"]).toContain("image/png");
  expect((await request.get("/projects/unknown")).status()).toBe(404);
});
