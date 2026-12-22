import { test, expect, type Page } from "@playwright/test";
import { readFileSync, readdirSync, existsSync } from "node:fs";

const coupon = "coupon-boundary",
  search = "stale-search";
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });

test("catalog discovers the receipt and search folders", async ({ page }) => {
  await page.goto("/");
  const catalog: { id: string }[] = await page.evaluate(
    async (path) => (await import(path)).catalog,
    "/src/content/index.ts",
  );
  expect(catalog.map((l) => l.id)).toContain("stale-search");
  expect(catalog.map((l) => l.id)).toContain(coupon);
  const folders = readdirSync("labs").filter((id) =>
    existsSync("labs/" + id + "/manifest.json"),
  );
  expect(catalog.map((l) => l.id).sort()).toEqual(folders.sort());
  for (const id of folders) {
    for (const role of ["detective", "tester", "developer", "reviewer"]) {
      await expect(
        page.locator('article a[href="#/lab/' + id + "/" + role + '"]').first(),
      ).toBeVisible();
    }
  }
});

for (const lab of [
  {
    id: coupon,
    steps: ["₹500", "SAVE10", "Apply"],
    cause: "threshold",
    value: "50",
    reviews: [
      ["lower", "reject", "early"],
      ["strict", "approve", "integer"],
    ],
  },
  {
    id: search,
    steps: ["Search ca", "Search cat", "Deliver cat #2", "Deliver ca #1"],
    cause: "stale",
    value: "cat #2",
    reviews: [["query", "reject", "repeat"]],
  },
]) {
  test(
    lab.id + " earns all roles with independent evidence",
    async ({ page }) => {
      await page.goto("/#/lab/" + lab.id + "/detective");
      for (const step of lab.steps) await button(page, step).click();
      await page
        .getByLabel("First unexpected event")
        .selectOption(String(lab.steps.length));
      await page.getByLabel("Likely cause").selectOption(lab.cause);
      await button(page, "Check diagnosis").click();
      await page.getByRole("link", { name: /Continue to Tester/ }).click();
      for (const step of lab.steps) {
        await page.getByLabel("Next step").selectOption({ label: step });
        await button(page, "Add step").click();
      }
      await page.getByLabel("Expected value").fill(lab.value);
      await button(page, "Check test").click();
      await page.getByRole("link", { name: /Continue to Developer/ }).click();
      await button(page, "Plain text").click();
      await page
        .getByLabel("JavaScript draft")
        .fill(readFileSync("labs/" + lab.id + "/reference.js", "utf8"));
      await button(page, "Run checks").click();
      await page.getByRole("link", { name: /Continue to Reviewer/ }).click();
      for (const [patch, verdict, reason] of lab.reviews) {
        await page.getByRole("combobox", { name: "Patch" }).selectOption(patch);
        await page.getByLabel("Verdict").selectOption(verdict);
        await page
          .getByRole("combobox", { name: "Reason" })
          .selectOption(reason);
        await button(page, "Run evidence").click();
        await button(page, "Submit review").click();
        if (patch === "lower")
          await expect(page.getByText(/Select another patch/)).toBeVisible();
      }
      await expect(page).toHaveURL(/debrief$/);
      await page.reload();
      await expect(page.getByText(/4 of 4 roles/)).toBeVisible();
    },
  );
}

test("receipt applies once per subtotal and resets when code changes", async ({
  page,
}) => {
  await page.goto("/#/lab/" + coupon + "/detective");
  await button(page, "SAVE10").click();
  for (const [amount, total] of [
    ["499", "499"],
    ["500", "500"],
    ["501", "450.9"],
  ]) {
    await button(page, "₹" + amount).click();
    await button(page, "Apply").click();
    await button(page, "Apply").click();
    await expect(
      page.getByText("Total ₹" + total, { exact: true }),
    ).toBeVisible();
  }
  await button(page, "INVALID").click();
  await expect(page.getByText("Total ₹501", { exact: true })).toBeVisible();
});

test("Clear keeps the pending request deliverable and the empty result testable", async ({
  page,
}) => {
  await page.goto("/#/lab/" + search + "/tester");
  for (const name of ["Search ca", "Clear", "Deliver ca #1"])
    await button(page, name).click();
  await expect(page.getByText("Results ca #1", { exact: true })).toBeVisible();
  await expect(button(page, "Deliver ca #1")).toHaveCount(0);
  await button(page, "Use replay").click();
  await button(page, "Check test").click();
  await expect(page.getByText(/Regression caught/)).toBeVisible();
});
