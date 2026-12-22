import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/tests/worker.html");
});

test("recovers after syntax error and cancellation", async ({ page }) => {
  const outcomes = await page.evaluate(async () => {
    const path = "/src/runner/client.ts";
    const { run } = await import(path).catch(() => ({}));
    if (!run) return ["transport unavailable"];
    const controller = new AbortController();
    const syntax = await run(
      "function step(",
      {},
      [{}],
      controller.signal,
    ).catch((e: Error & { kind: string; step: number }) => [e.kind, e.step]);
    const pending = run(
      "function step(){while(true){}}",
      {},
      [{}],
      controller.signal,
    );
    controller.abort();
    const cancelled = await pending.catch((e: Error) => e.name);
    const [result] = await run(
      "function step(s,a){return {text:s.text+a.text}}",
      { text: "Rec" },
      [{ text: "overed" }],
      new AbortController().signal,
    );
    document.querySelector("output")!.textContent = result.text;
    return [syntax, cancelled];
  });
  expect(outcomes).toEqual([["syntax", 1], "AbortError"]);
  await expect(page.getByText("Recovered")).toBeVisible();
});
for (const phase of ["startup", "active", "stale"]) {
  test("guards against " + phase + " worker faults", async ({ page }) => {
    await page.route("**/src/runner/worker.ts*", (route) =>
      route.fulfill({
        contentType: "application/javascript",
        body:
          phase === "startup"
            ? ""
            : `
        postMessage({type:"ready"});
        onmessage = ({data:{id}}) => {
          postMessage({type:"result", id:id-1, trace:[{wrong:true}]});
          if ("${phase}" === "stale")
            postMessage({type:"result", id, trace:[{correct:true}]});
        };
      `,
      }),
    );
    const result = await page.evaluate(async () => {
      const path = "/src/runner/client.ts";
      const { run } = await import(path).catch(() => ({}));
      if (!run) return "transport unavailable";
      const start = performance.now();
      return run(
        "function step(){return {}}",
        {},
        [{}],
        new AbortController().signal,
      ).catch((e: { kind: string }) => ({
        kind: e.kind,
        elapsed: performance.now() - start,
      }));
    });
    if (phase === "stale") expect(result).toEqual([{ correct: true }]);
    else {
      expect(result.kind).toBe(phase === "startup" ? "load" : "resource");
      const deadline = phase === "startup" ? 10000 : 2000;
      expect(result.elapsed).toBeGreaterThanOrEqual(deadline - 50);
      expect(result.elapsed).toBeLessThan(deadline + 2000);
    }
  });
}
