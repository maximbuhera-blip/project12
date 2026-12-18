import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("foodbook-v1", JSON.stringify({ version: 5 }));
  });
  await page.route("**/_next/image**", (route) => route.fulfill({ status: 200, contentType: "image/svg+xml", body: "<svg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/>" }));
  await page.route("https://images.unsplash.com/**", (route) => route.abort());
  await page.goto("/", { waitUntil: "domcontentloaded" });
});

test("AC05 — відкриває деталі вибраного рецепта", async ({ page }) => {
  await page.getByRole("navigation", { name: "Основна навігація" }).getByRole("button", { name: "Рецепти" }).click();
  await page.getByRole("button", { name: "Відкрити рецепт Вівсянка з яблуком і горіхами" }).click();

  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("heading", { name: "Вівсянка з яблуком і горіхами" })).toBeVisible();
  await expect(dialog.getByText("Інгредієнти", { exact: true })).toBeVisible();
});

test("AC06 — показує кроки рецепта у правильному порядку", async ({ page }) => {
  await page.goto("/?recipe=oatmeal", { waitUntil: "domcontentloaded" });

  const steps = page.getByRole("dialog").locator(".steps-list > li");
  await expect(page.getByRole("dialog").getByRole("heading", { name: "Вівсянка з яблуком і горіхами" })).toBeVisible();
  await expect(steps).toHaveCount(5);
  await expect(steps.nth(0)).toContainText("Помийте яблуко");
  await expect(steps.nth(1)).toContainText("невелику пательню або сотейник");
  await expect(steps.nth(4)).toContainText("Перед їжею дайте трохи охолонути");
});

test("AC19 — зберігає пошкоджені локальні дані й показує зрозуміле повідомлення", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("foodbook-v1", "{пошкоджений-json");
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.getByRole("status")).toContainText("Не вдалося прочитати збережені дані");
  await expect(page.getByRole("heading", { name: "Твоя кулінарна книга. Твої правила." })).toBeVisible();
  await expect.poll(() => page.evaluate(() => localStorage.getItem("foodbook-v1"))).toBe("{пошкоджений-json");
});

test("AC20 — повідомляє про помилку запису і не підтверджує збереження", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("foodbook-v1", JSON.stringify({ version: 5 }));
    const originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key: string, value: string) {
      if (key === "foodbook-v1") throw new DOMException("Storage is full", "QuotaExceededError");
      originalSetItem.call(this, key, value);
    };
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  await expect(page.getByRole("status")).toContainText("Браузер не зміг зберегти дані");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("foodbook-v1"))).toBe(JSON.stringify({ version: 5 }));
});

test("головна: показує підсумок тижня", async ({ page }) => {
  await page.getByRole("navigation").getByRole("button", { name: "Статистика" }).click();
  await expect(page.getByRole("heading", { name: "Підсумок тижня" })).toBeVisible();
  await expect(page.getByText("Страв заплановано", { exact: false }).first()).toBeVisible();
});

test("головна: додає і видаляє заняття з плану дня", async ({ page }) => {
  await page.getByRole("heading", { name: "План на сьогодні" }).scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "Обрати рецепт" }).click();
  await page.getByRole("button", { name: /Вівсянка з яблуком і горіхами/ }).click();
  await expect(page.getByRole("heading", { name: "Вівсянка з яблуком і горіхами" })).toBeVisible();
  await page.getByRole("button", { name: "Додати до плану" }).click();
  await expect(page.locator(".today-meal")).toContainText("Вівсянка з яблуком і горіхами");
  await page.getByRole("button", { name: "Видалити зі плану" }).click();
  await expect(page.locator(".today-meal")).toHaveCount(0);
});

test("головна: пошук у швидкому старті показує підбір", async ({ page }) => {
  await page.getByRole("textbox", { name: "Продукти, які є вдома" }).fill("курка");
  await page.getByRole("button", { name: "Знайти страви" }).click();
  await expect(page.locator(".quick-recipe-results .quick-recipe").first()).toBeVisible();
});
