import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
for (const width of [320, 390, 768, 1440]) {
  test(`responsive navigation and accessibility at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await expect(page.locator("h1")).toContainText("ciência");
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    for (const img of await page.locator("img").all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((i) => i.complete && i.naturalWidth > 0))
        .toBe(true);
    }
    if (width <= 900) {
      for (let i = 0; i < 2; i++) {
        await page.locator(".menu").click();
        await expect(page.locator("nav")).toBeVisible();
        await page.locator("nav a").first().click();
        await expect(page.locator("nav")).not.toBeVisible();
      }
    }
    for (const a of await page.locator('a[href^="#"]').all()) {
      const hash = await a.getAttribute("href");
      if (hash !== "#") expect(await page.locator(hash).count()).toBe(1);
    }
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(audit.violations).toEqual([]);
    expect(errors).toEqual([]);
  });
}
test("catalogue, languages, persistent preference and FAQ", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator("#result-count")).toHaveText(
    "89 experiências encontradas",
  );
  await page.locator("#show-all").click();
  await expect(page.locator(".result")).toHaveCount(89);
  await expect(page.locator("#show-all")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
  await page.locator("#show-all").click();
  await expect(page.locator(".result")).toHaveCount(8);
  await expect(page.locator("#show-all")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await page.locator('[data-subject="biology"]').click();
  await expect(page.locator('[data-filter="biology"]')).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.locator("#search").fill("zzzz");
  await expect(page.locator(".empty")).toBeVisible();
  await page.locator('[data-filter="all"]').click();
  await page.locator("#search").fill("  moleculas  ");
  await expect(page.locator(".result")).toHaveCount(1);
  await expect(page.locator("#result-count")).toHaveText("1 experiência encontrada");
  await page.locator("#search").fill("");
  await page.locator("#language").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("h1")).toContainText("Science");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  for (const summary of await page.locator("#perguntas summary").all()) {
    await summary.click();
    await expect(summary.locator("..")).toHaveAttribute("open", "");
    await summary.click();
  }
  expect(
    (await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze())
      .violations,
  ).toEqual([]);
  await expect(page.locator(".download-action:disabled")).toHaveCount(0);
  await expect(page.locator(".download-action[href]")).toHaveCount(3);
  await expect(page.locator('[data-download="appimage"]')).toContainText(
    "Available",
  );
  for (const summary of await page
    .locator(".file-verification summary")
    .all()) {
    await summary.click();
    await expect(summary.locator("..").locator("code")).toBeVisible();
    await summary.click();
  }
  await page.locator("#language").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-MZ");
});
test("reduced motion and keyboard access", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main")).toBeFocused();
  expect(
    await page
      .locator(".hero-lab")
      .first()
      .evaluate((el) => getComputedStyle(el).animationName),
  ).toBe("none");
});
test("gallery changes actual images repeatedly", async ({ page }) => {
  await page.goto("/");
  for (let pass = 0; pass < 2; pass++)
    for (const button of await page.locator("[data-preview]").all()) {
      await button.click();
      await expect(button).toHaveAttribute("aria-pressed", "true");
      await expect
        .poll(() =>
          page
            .locator(".preview-main img")
            .evaluate((i) => i.complete && i.naturalWidth > 0),
        )
        .toBe(true);
      await expect(page.locator(".preview-main figcaption")).toContainText(
        await button.textContent(),
      );
    }
});
for (const theme of ["light", "dark"])
  for (const lang of ["pt", "en"]) {
    test(`theme ${theme} / ${lang}: contrast, images and mobile layout`, async ({
      page,
    }) => {
      await page.addInitScript(
        ({ theme, lang }) => {
          localStorage.setItem("simlab-theme", theme);
          localStorage.setItem("simlab-language", lang);
        },
        { theme, lang },
      );
      await page.goto("/");
      await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
      await expect(page.locator("html")).toHaveAttribute(
        "lang",
        lang === "pt" ? "pt-MZ" : "en",
      );
      await expect(page.locator(".lab-feature img")).toHaveAttribute(
        "src",
        new RegExp(`-${lang}-${theme}\\.png$`),
      );
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa"])
            .analyze()
        ).violations,
      ).toEqual([]);
      await page.setViewportSize({ width: 390, height: 844 });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await expect(page.locator(".download-action:disabled")).toHaveCount(0);
      await page.locator("#theme").click();
      await expect(page.locator("html")).toHaveAttribute(
        "data-theme",
        theme === "light" ? "dark" : "light",
      );
      expect(
        await page.evaluate(() => localStorage.getItem("simlab-theme")),
      ).toBe(theme === "light" ? "dark" : "light");
    });
  }

test("All platforms use owner-confirmed URLs", async ({ page }) => {
  await page.goto("/");
  for (const kind of ["setup", "portable", "appimage"]) {
    const link = page.locator(`[data-download="${kind}"] .download-action`);
    const url =
      kind === "appimage"
        ? "https://simlab.danielpro.dev/downloads/SimLab-1.0.3.AppImage"
        : `https://simlab.danielpro.dev/downloads/SimLab-1.0.3-${kind}.exe`;
    const version = "1.0.3";
    await expect(
      page.locator(`[data-download="${kind}"] .file-meta`),
    ).toContainText(`v${version}`);
    await expect(link).toHaveAttribute("href", url);
    await expect(link).toHaveText("Transferir");
    // Verify browser navigation wiring without pretending this stub validates the server.
    await page.route(url, (route) =>
      route.fulfill({
        status: 200,
        contentType: "text/html",
        body: "<p>Navigation test only</p>",
      }),
    );
    await link.click();
    await expect(page).toHaveURL(url);
    await page.goto("/");
  }
  await expect(page.locator('[data-download="appimage"] code')).toHaveText(
    "d192ce33762607b725ae73cc8c4f1343804b26a35b07a9911615045e8cc066b5",
  );
});

test("native captures and opt-in video remain accessible with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const mediaRequests = [];
  page.on("request", (request) => {
    if (request.url().endsWith(".mp4")) mediaRequests.push(request.url());
  });
  await page.goto("/");
  await expect(page.locator(".brand").first()).not.toContainText(/educare/i);
  await expect(page.locator(".hero-note")).toContainText("Windows e Linux");
  const image = page.locator(".lab-feature img");
  await expect
    .poll(() => image.evaluate((i) => i.naturalWidth))
    .toBeGreaterThan(2000);
  await expect(image.locator("..")).toHaveAttribute(
    "href",
    await image.evaluate((i) => i.src),
  );
  const video = page.locator(".studio video");
  expect(
    await video.evaluate(
      (v) => v.paused && !v.autoplay && v.preload === "none",
    ),
  ).toBe(true);
  expect(mediaRequests).toEqual([]);
  await page.locator(".studio .demo-play").click();
  await expect
    .poll(() => video.evaluate((v) => v.currentTime))
    .toBeGreaterThan(0.1);
  await video.evaluate((v) => v.pause());
  await page.locator("#theme").click();
  expect(await video.evaluate((v) => v.paused)).toBe(true);
  await expect(video).toHaveAttribute("data-src", /studio-pt-dark\.mp4$/);
  await page.locator("#language").click();
  await expect(page.locator(".studio video")).toHaveAttribute(
    "data-src",
    /studio-en-dark\.mp4$/,
  );
  await page.locator(".motion-demo summary").click();
  const dna = page.locator(".motion-demo video");
  await page.locator(".motion-demo .demo-play").click();
  await expect
    .poll(() => dna.evaluate((v) => v.currentTime))
    .toBeGreaterThan(0.1);
});

for (const lang of ["pt", "en"]) {
  test(`gallery original link follows the selected capture in ${lang}`, async ({
    page,
  }) => {
    await page.addInitScript(
      (lang) => localStorage.setItem("simlab-language", lang),
      lang,
    );
    await page.goto("/");
    const buttons = await page.locator("[data-preview]").all();
    for (const button of [...buttons.slice(1), buttons[0]]) {
      await button.click();
      const link = page.locator(".preview-main .capture-link");
      const title = await button.textContent();
      await expect(link).toHaveAccessibleName(
        (lang === "pt"
          ? "Abrir captura original: Captura real: "
          : "Open original capture: Actual capture: ") + title,
        { timeout: 1000 },
      );
      await expect(link).toHaveAttribute(
        "href",
        await page.locator(".preview-main img").evaluate((img) => img.src),
      );
    }
  });
}

test("visible gallery advances every two seconds, supports pause, and Studio autoplays silently", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator(".preview-main").scrollIntoViewIfNeeded();
  await page.locator('.preview-main img').hover();
  const selected = () =>
    page
      .locator('[data-preview][aria-pressed="true"]')
      .getAttribute("data-preview");
  const initial = await selected();
  await expect.poll(selected, { timeout: 3400 }).not.toBe(initial);
  await page.locator("#gallery-motion").click();
  const paused = await selected();
  await page.waitForTimeout(2400);
  expect(await selected()).toBe(paused);
  await page.locator("#gallery-motion").click();
  await expect.poll(selected, { timeout: 3400 }).not.toBe(paused);
  const video = page.locator(".studio video");
  await video.scrollIntoViewIfNeeded();
  await expect
    .poll(() => video.evaluate((v) => v.currentTime), { timeout: 5000 })
    .toBeGreaterThan(0.1);
  expect(
    await video.evaluate(
      (v) => v.muted && v.loop && v.playsInline && v.controls,
    ),
  ).toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(() => video.evaluate((v) => v.paused)).toBe(true);
  await expect(page.locator("#gallery-motion")).toBeDisabled();
});

test("mobile navigation moves keyboard focus to menu, destination, and language control", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 750 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Abrir menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  const firstLink = page.locator("#primary-nav a").first();
  await expect(firstLink).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await page.keyboard.press("Enter");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#explorar$/);
  await expect(page.locator("#explorar")).toBeFocused();

  const language = page.locator("#language");
  await language.focus();
  await page.keyboard.press("Enter");
  await expect(language).toBeFocused();
  await expect(language).toHaveAccessibleName("Mudar para português");
});

test("theme follows system changes until the visitor selects a theme", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".lab-feature img")).toHaveAttribute(
    "src",
    /-dark\.png$/,
  );
  await page.locator("#theme").click();
  await page.emulateMedia({ colorScheme: "light" });
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(root).toHaveAttribute("data-theme", "light");
});

test("pendulum changes period and can be reset without autoplay", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const period = page.locator("#period");
  const initial = await period.innerText();
  await page.locator("#rope").press("ArrowRight");
  await expect(period).not.toHaveText(initial);
  await page.locator("#reset").click();
  await expect(period).toHaveText(initial);
  await page.locator('[data-quick="physics"]').click();
  await expect(page.locator('[data-filter="physics"]')).toHaveAttribute("aria-pressed", "true");
});

test("starts the pendulum automatically unless motion is reduced", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const bob = page.locator("#swing g");
  const start = await bob.getAttribute("transform");
  await expect(bob).not.toHaveAttribute("transform", start);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("#run")).toHaveAccessibleName("Iniciar pêndulo");
});

test("catalogue opens challenges and preserves the search on dismissal", async ({ page }) => {
  await page.goto("/");
  await page.locator("#search").fill("moleculas");
  const result = page.locator(".result");
  await result.click();
  const dialog = page.getByRole("dialog", { name: "Moléculas em 3D" });
  await expect(dialog).toBeVisible();
  await dialog.locator("summary").click();
  await expect(dialog.locator("details p")).toContainText("104,5°");
  await page.keyboard.press("Escape");
  await expect(result).toBeFocused();
  await expect(page.locator("#search")).toHaveValue("moleculas");
});
