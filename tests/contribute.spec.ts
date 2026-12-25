import { test, expect } from "@playwright/test";

test("Propose a lab opens the structured lab.yml issue template", async ({
  page,
}) => {
  await page.goto("/#/contribute");

  const proposeLink = page.getByRole("link", { name: "Propose a lab" });
  await expect(proposeLink).toBeVisible();

  const href = await proposeLink.getAttribute("href");
  expect(href).not.toBeNull();

  const url = new URL(href!);
  expect(url.origin + url.pathname).toBe(
    "https://github.com/d1vyom/BreakLab/issues/new",
  );
  expect(url.searchParams.get("template")).toBe("lab.yml");
  expect(url.searchParams.has("title")).toBe(false);
  expect(url.searchParams.has("body")).toBe(false);

  // Verify the other links are still intact
  await expect(
    page.getByRole("link", { name: "Browse issues" }),
  ).toHaveAttribute("href", "https://github.com/d1vyom/BreakLab/issues");
  await expect(
    page.getByRole("link", { name: "Read the author guide" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/d1vyom/BreakLab/blob/main/CONTRIBUTING.md",
  );
});
