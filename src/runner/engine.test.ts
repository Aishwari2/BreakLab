import { expect, it } from "vitest";
import { execute } from "./engine";

it("returns one snapshot per action", async () => {
  expect(
    await execute("function step(s){return {n:s.n+1}}", { n: 1 }, [{}]),
  ).toEqual([{ n: 2 }]);
});
it("carries only JSON state between events and starts fresh for each case", async () => {
  const source =
    "let n=0; function step(s,a){ s.list.push(a.x + ++n);return s }";
  const initial = { list: [] };
  for (let i = 0; i < 2; i++)
    expect(await execute(source, initial, [{ x: 3 }, { x: 7 }])).toEqual([
      { list: [4] },
      { list: [4, 8] },
    ]);
  expect(initial.list).toEqual([]);
});
it("keeps host APIs, time and randomness out of the guest", async () => {
  expect(
    await execute(
      'function step(){return {denied:[typeof document,typeof fetch,typeof localStorage,typeof postMessage,typeof setTimeout,typeof Date,typeof Math.random,typeof process,typeof require,typeof WebAssembly].every(x=>x==="undefined")}}',
      {},
      [{}],
    ),
  ).toEqual([{ denied: true }]);
});
it.each([
  "null",
  "[]",
  "{x:NaN}",
  "{x:[undefined]}",
  "{x:Infinity}",
  "{x:()=>1}",
  "{x:Symbol()}",
  "{x:1n}",
  "Promise.resolve({})",
  "{x:new Map()}",
  "{constructor:3}",
  "{x:{prototype:1}}",
  "{get x(){return 3}}",
  "Array(40).fill(0).reduce(v=>({v}),{})",
])("rejects non-state %s", async (value) => {
  await expect(
    execute("function step(){return " + value + "}", {}, [{}]),
  ).rejects.toMatchObject({ kind: "invalid-state", step: 1 });
});
it.each([
  ["function step(", "syntax"],
  ['import x from "outside"', "syntax"],
  ['function step(){throw Error("oops")}', "runtime"],
  ["function step(){while(true){}}", "resource"],
  ["function step(){return {x:new ArrayBuffer(32000000)}}", "resource"],
  ['function step(){return {x:"x".repeat(65536)}}', "resource"],
  ["//" + "界".repeat(5500), "resource"],
])("classifies failure %# and recovers", async (source, kind) => {
  await expect(execute(source, {}, [{}])).rejects.toMatchObject({ kind });
  expect(await execute("function step(s){return s}", {}, [{}])).toEqual([{}]);
});
it("limits cumulative UTF-8 bytes and identifies the failing step", async () => {
  await expect(
    execute('function step(){return {x:"界".repeat(12000)}}', {}, [{}, {}]),
  ).rejects.toMatchObject({ kind: "resource", step: 2 });
});
it.each([
  { steps: 1, last: 65526 },
  { steps: 2, last: 32759 },
])(
  "counts JSON trace punctuation for $steps step(s)",
  async ({ steps, last }) => {
    const source = 'function step(s,a){return {x:"x".repeat(a.size)}}';
    const actions = steps === 1 ? [] : [{ size: 32758 }];
    const run = (size: number) => execute(source, {}, [...actions, { size }]);
    expect(JSON.stringify(await run(last))).toHaveLength(65536);
    await expect(run(last + 1)).rejects.toMatchObject({
      kind: "resource",
      step: steps,
    });
  },
);
it("rejects traces over 20 actions", async () => {
  await expect(
    execute("function step(s){return s}", {}, Array(21).fill({})),
  ).rejects.toMatchObject({ kind: "resource" });
});
it("requires a step declaration and rejects a top-level return", async () => {
  await expect(execute("return {n:1}", {}, [{}])).rejects.toMatchObject({
    kind: "syntax",
  });
});
it("rejects a sparse array even with extra properties", async () => {
  await expect(
    execute("function step(){const a=Array(1);a.x=2;return {a}}", {}, [{}]),
  ).rejects.toMatchObject({ kind: "invalid-state" });
});
it("does not trust replacement guest encoders or finite checks", async () => {
  await expect(
    execute(
      'function step(){JSON.stringify=()=>"";Number.isFinite=()=>true;return {n:NaN}}',
      {},
      [{}],
    ),
  ).rejects.toMatchObject({ kind: "invalid-state" });
});
it("accepts exactly twenty steps", async () => {
  expect(
    await execute(
      "function step(s){return {n:s.n+1}}",
      { n: 0 },
      Array(20).fill({}),
    ),
  ).toHaveLength(20);
});
