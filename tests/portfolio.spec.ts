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
test("prévia não abre detalhes nem desloca os outros projetos", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const card = page.locator("#trigger-cardapiu");
  const other = page.locator("#trigger-cardapiu-mobile");
  await card.scrollIntoViewIfNeeded();
  const position = await other.boundingBox();
  await card.hover();
  await page.mouse.move(1, 1);
  await page.waitForTimeout(300);
  await expect(card).toHaveAttribute("data-preview", "false");
  await card.hover();
  await expect(card).toHaveAttribute("data-preview", "true");
  await expect(card.locator("img")).toHaveAttribute("src", /02-catalogo/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(await other.boundingBox()).toEqual(position);
  await card.click();
  await expect(
    page.locator('#cardapiu .slide[aria-hidden="false"] img'),
  ).toHaveAttribute("src", /02-catalogo/);
  await page.getByRole("button", { name: "Próximo projeto" }).click();
  await expect(page.locator("#cardapiu-mobile")).toBeVisible();
  await page.getByRole("button", { name: "Projeto anterior" }).click();
  await expect(page.locator("#cardapiu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(card).toBeFocused();
});
test("detalhes por teclado e prévia com movimento reduzido", async ({
  page,
}) => {
  await page.goto("/");
  const card = page.locator("#trigger-papelaria");
  await card.hover();
  await expect(card).toHaveAttribute("data-preview", "true");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await card.press("Enter");
  await expect(page.locator("#papelaria")).toBeVisible();
  await expect(page.locator("#papelaria a")).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(card).toBeFocused();
  await card.press("Space");
  await expect(page.locator("#papelaria")).toBeVisible();
  await page.getByRole("button", { name: "Fechar" }).click();
  await expect(card).toBeFocused();
});
test("galeria e modal com retorno de foco", async ({ page }) => {
  await capture(page);
  const dialog = page.locator(".gallery dialog");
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
  await expect(page.locator("#papelaria")).toBeVisible();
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
      await expect(page.locator("#papelaria")).toBeVisible();
      await page.getByRole("button", { name: "Próximo projeto" }).tap();
      await page.getByRole("button", { name: "Próximo projeto" }).tap();
      await expect(page.locator("#cardapiu .gallery")).toBeVisible();
      expect(
        await page
          .locator(".project-dialog")
          .evaluate((el) => el.scrollWidth <= el.clientWidth),
      ).toBe(true);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      await page.getByRole("button", { name: "Fechar" }).tap();
      await expect(page.locator(".project-dialog")).not.toBeVisible();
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
  await expect(page.locator(".gallery dialog")).not.toBeVisible();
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
