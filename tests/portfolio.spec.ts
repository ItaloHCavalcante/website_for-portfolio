import { test, expect, type Page } from "@playwright/test";
async function capture(page: Page, count = 2) {
  await page.route("**/src/data/projects.ts*", async (route) => {
    const response = await route.fetch();
    const body = await response.text();
    await route.fulfill({
      response,
      body:
        body +
        "\nprojects[0].images=" +
        JSON.stringify(
          ["sky", "portfolio"].slice(0, count).map((src) => ({
            src:
              src === "sky" ? "/images/sky.webp" : "/images/og/portfolio.png",
            alt: { "pt-BR": src, en: src },
          })),
        ),
    });
  });
  await page.goto("/");
  await page.locator("#trigger-papelaria").click();
}
test("idioma, navegação, preferência e contato", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.locator("select").selectOption("en");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByText("View projects").click();
  await expect(page.locator("#projetos h2")).toBeInViewport();
  await page.getByRole("link", { name: "Get in touch", exact: true }).click();
  await page.getByRole("button", { name: /Copy email/ }).click();
  await expect(page.getByRole("status")).toHaveText("Email copied!");
  await expect(
    page.evaluate(() => navigator.clipboard.readText()),
  ).resolves.toBe("italohenriquecavalcante@hotmail.com");
});
test("hover, atraso, fixar, exclusividade e teclado", async ({ page }) => {
  await page.route("**/src/data/projects.ts*", async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      body: (await response.text()) + "\nprojects[0].images=[]",
    });
  });
  await page.goto("/");
  const a = page.locator("#trigger-papelaria"),
    b = page.locator("#trigger-portal-solicitacoes");
  await expect(page.locator("#papelaria")).not.toBeVisible();
  await a.hover();
  await expect(a).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#papelaria .cover")).toBeVisible();
  await expect(page.locator("#papelaria a")).toHaveCount(0);
  await page.mouse.move(5, 300);
  await page.waitForTimeout(110);
  await expect(a).toHaveAttribute("aria-expanded", "true");
  await expect(a).toHaveAttribute("aria-expanded", "false");
  await a.click();
  await b.hover();
  await expect(a).toHaveAttribute("aria-pressed", "true");
  await b.click();
  await expect(a).toHaveAttribute("aria-expanded", "false");
  await expect(b).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(b).toHaveAttribute("aria-expanded", "false");
  await b.press("Enter");
  await expect(b).toHaveAttribute("aria-expanded", "true");
  await b.press("Space");
  await expect(b).toHaveAttribute("aria-expanded", "false");
});
test("galeria e modal com retorno de foco", async ({ page }) => {
  await capture(page);
  const dialog = page.getByRole("dialog");
  await page
    .locator("#papelaria")
    .getByRole("button", { name: "Próxima imagem" })
    .click();
  const slide = page.getByRole("button", { name: "Ampliar portfolio" });
  await slide.click();
  await expect(dialog).toBeVisible();
  await page.keyboard.press("ArrowLeft");
  await expect(dialog.locator("img")).toHaveAttribute("alt", "sky");
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("Escape");
  await expect(slide).toBeFocused();
  await expect(dialog).not.toBeVisible();
  await slide.click();
  await page.mouse.click(10, 10);
  await expect(dialog).not.toBeVisible();
  await slide.click();
  await dialog.getByRole("button", { name: "Fechar" }).click();
  await expect(page.locator("#trigger-papelaria")).toHaveAttribute(
    "aria-expanded",
    "true",
  );
});
test("imagem única", async ({ page }) => {
  await capture(page, 1);
  await expect(page.locator("#papelaria .slide")).toHaveCount(1);
  await expect(page.locator("#papelaria .controls")).toHaveCount(0);
});
test("redução de movimento do sistema", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass("reduce");
});
test("foto estática sem ícones decorativos", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const photo = page.locator(".face");
  await expect(photo).toBeVisible();
  await expect(
    page.locator(".space svg, .space canvas, .space .meteor"),
  ).toHaveCount(0);
  const position = await photo.boundingBox();
  await page.mouse.move(5, 5);
  await page.evaluate(() => window.scrollTo({ top: 60, behavior: "instant" }));
  await expect
    .poll(() =>
      photo.evaluate((el) => el.getBoundingClientRect().top + scrollY),
    )
    .toBeCloseTo(position!.y, 1);
});
for (const width of [320, 375, 390, 768, 1024, 1366, 1440, 1920]) {
  test.describe(width + "px", () => {
    test.use({ viewport: { width, height: 850 }, hasTouch: true });
    test("responsividade e toque", async ({ page }) => {
      await page.goto("/");
      await expect(page.locator("header select")).toHaveCount(1);
      await expect(page.locator("header a,header button,nav")).toHaveCount(0);
      await page.locator('#inicio a[href="#projetos"]').tap();
      const card = page.locator("#trigger-papelaria");
      await card.tap();
      await expect(card).toHaveAttribute("aria-expanded", "true");
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      await card.tap();
      await expect(card).toHaveAttribute("aria-expanded", "false");
    });
  });
}
test("arraste no carrossel", async ({ page }) => {
  await capture(page);
  const gallery = page.locator("#papelaria .gallery");
  await gallery.scrollIntoViewIfNeeded();
  const box = await gallery.boundingBox();
  if (!box) throw Error("Galeria ausente");
  const y = box.y + box.height / 3;
  await page.mouse.move(box.x + 0.85 * box.width, y);
  await page.mouse.down();
  await page.mouse.move(box.x + 0.1 * box.width, y, { steps: 12 });
  await page.mouse.up();
  await expect(gallery.locator(".controls:visible span")).toHaveText("2 / 2");
  await expect(page.getByRole("dialog")).not.toBeVisible();
});
test("ordem das seções e atalho para contato direto", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#projetos + #tecnologias")).toHaveCount(1);
  await page.getByRole("link", { name: "Entrar em contato" }).click();
  await expect(page.locator("#contato h2")).toHaveText("Entre em contato");
  await expect(page.locator("#contato h2")).toBeInViewport();
  await expect(page.locator("#contato p")).toHaveCount(0);
  await expect(page.locator("#contato a")).toHaveCount(3);
});
