import { expect, test } from "vitest";
import { audit } from "../grading";
import {
  catalog,
  cart,
  controls,
  observe,
  same,
  validateActions,
  validateLab,
  validateState,
} from "./index";

test("discovered cart restores two copies and exposes the seeded patch", async () => {
  expect(catalog.map((l) => l.id)).toContain("vanishing-cart");
  const example = cart.fixtures.find((f) => f.id === cart.example)!;
  expect(observe(cart, example.expected.at(-1)!)).toEqual({
    "cart.notebook": 2,
    "cart.pencil": 0,
  });
  expect(example.outcomes.seed).toEqual({
    step: 3,
    path: "cart.notebook",
    value: 1,
  });
  await expect(audit(cart)).resolves.toBeUndefined();
});
test("other discovered labs meet the same evidence rules", async () => {
  for (const lab of catalog) if (lab !== cart) await audit(lab);
});
test("only defined actions and complete bounded states are valid", () => {
  expect(controls(cart, [])).toContainEqual({
    label: "Add notebook",
    action: { type: "add", sku: "notebook" },
  });
  expect(() =>
    validateActions(cart, [{ type: "add", sku: "other" }]),
  ).toThrow();
  expect(() =>
    validateActions(cart, Array(21).fill({ type: "reload" })),
  ).toThrow();
  expect(() =>
    validateState(cart, {
      ...cart.view.initial,
      saved: { notebook: -1, pencil: 0 },
    }),
  ).toThrow();
  expect(() =>
    validateState(cart, { ...cart.view.initial, extra: 0 }),
  ).toThrow();
  expect(same({ b: 1, a: 2 }, { a: 2, b: 1 })).toBe(true);
});
test("invalid author data fails closed", () => {
  for (const lab of [
    { ...cart, id: "../cart" },
    {
      ...cart,
      author: { name: "Bad", url: "https://github.com.evil.test/foo" },
    },
    { ...cart, causes: cart.causes.map(() => cart.causes[0]) },
    { ...cart, fixtures: [...cart.fixtures, cart.fixtures[0]] },
    {
      ...cart,
      view: {
        ...cart.view,
        controls: [{ label: "Unknown", action: { type: "launch" } }],
      },
    },
    { ...cart, target: { action: "reload", fields: ["saved.notebook"] } },
    { ...cart, candidates: [{ ...cart.candidates[0], reason: "missing" }] },
    {
      ...cart,
      fixtures: cart.fixtures.map((f) => ({
        ...f,
        outcomes: { ...f.outcomes, seed: "pass" },
      })),
    },
  ])
    expect(() => validateLab(lab)).toThrow();
});
test("a mismatch elsewhere or at another step cannot prove a counterexample", async () => {
  for (const override of [{ step: 2 }, { value: 0 }, { path: "cart.pencil" }]) {
    const copy = structuredClone(cart);
    copy.fixtures.find((f) => f.id === copy.example)!.outcomes.seed = {
      step: 3,
      path: "cart.notebook",
      value: 1,
      ...override,
    };
    await expect(audit(copy)).rejects.toThrow();
  }
});
test("intermediate states are checked even if the final state matches", async () => {
  const copy = structuredClone(cart);
  copy.fixtures.find((f) => f.id === copy.example)!.expected[0].saved = {
    notebook: 0,
    pencil: 0,
  };
  await expect(audit(copy)).rejects.toThrow();
});
