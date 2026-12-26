import { test, expect } from "@playwright/test";

const LAB_ID = "mixed-cart";
const ROLES = ["detective", "tester", "developer", "reviewer"] as const;

test("vanishing-cart stays first in the library order", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("article h2 a");
  await expect(cards.first()).toBeVisible();
  const hrefs = await cards.evaluateAll((links) =>
    links.map((a) => a.getAttribute("href") ?? ""),
  );
  expect(hrefs[0]).toContain("/lab/vanishing-cart/");
  expect(hrefs.some((href) => href.includes(`/lab/${LAB_ID}/`))).toBe(true);
});

test("single-item reloads survive while mixed-cart reload drops pencil", async ({
  page,
}) => {
  await page.goto(`/#/lab/${LAB_ID}/detective`);

  // Notebook-only reload survives
  await page.getByRole("button", { name: "Add notebook", exact: true }).click();
  await page.getByRole("button", { name: "Reload shop", exact: true }).click();
  await expect(page.getByText("Notebook quantity 1", { exact: true })).toBeVisible();
  await expect(page.getByText("Pencil quantity 0", { exact: true })).toBeVisible();

  // Clear and verify pencil-only reload survives
  await page.getByRole("button", { name: "Clear cart", exact: true }).click();
  await page.getByRole("button", { name: "Add pencil", exact: true }).click();
  await page.getByRole("button", { name: "Reload shop", exact: true }).click();
  await expect(page.getByText("Notebook quantity 0", { exact: true })).toBeVisible();
  await expect(page.getByText("Pencil quantity 1", { exact: true })).toBeVisible();

  // Add notebook to form a mixed cart, then reload -> pencil drops to 0
  await page.getByRole("button", { name: "Add notebook", exact: true }).click();
  await page.getByRole("button", { name: "Reload shop", exact: true }).click();
  await expect(page.getByText("Notebook quantity 1", { exact: true })).toBeVisible();
  await expect(page.getByText("Pencil quantity 0", { exact: true })).toBeVisible();

  // Clear and verify notebook-then-pencil mixed cart also drops pencil on reload
  await page.getByRole("button", { name: "Clear cart", exact: true }).click();
  await page.getByRole("button", { name: "Add notebook", exact: true }).click();
  await page.getByRole("button", { name: "Add pencil", exact: true }).click();
  await page.getByRole("button", { name: "Reload shop", exact: true }).click();
  await expect(page.getByText("Notebook quantity 1", { exact: true })).toBeVisible();
  await expect(page.getByText("Pencil quantity 0", { exact: true })).toBeVisible();
});

for (const role of ROLES) {
  test(`${role} role loads mixed-cart`, async ({ page }) => {
    await page.goto(`/#/lab/${LAB_ID}/${role}`);
    await expect(
      page.getByRole("heading", { name: /mixed cart/i }).first(),
    ).toBeVisible();
  });
}