# BreakLab

**Why did my shopping cart disappear after a refresh?** BreakLab is a browser-based debugging workshop built around reports like this one. Follow a defect from its first visible symptom to a tested fix.

**Status** · [Read the proposed design](docs/superpowers/specs/2026-12-23-breaklab-design.md). There is no runnable release yet.

## One bug, four perspectives

| Role | Your task |
| --- | --- |
| Detective | Reproduce the report and find the first incorrect state change. |
| Tester | Build a case that fails on the original and passes on the repair. |
| Developer | Edit JavaScript, replay the interaction and run regression checks. |
| Reviewer | Inspect a proposed patch and back your decision with evidence. |

The first three planned labs cover cart persistence, coupon thresholds and out-of-order search responses. Each will run locally in the browser without an account.

## Get involved

Have a bug worth teaching? [Open an issue](https://github.com/d1vyom/BreakLab/issues/new) with a fictional example, steps to reproduce, expected and observed results, and one nearby case that still works. Please leave out private data and proprietary code.

The planned stack uses React, TypeScript, Vite, CodeMirror and QuickJS WebAssembly. Setup instructions and the challenge authoring guide will arrive with the runnable project.

## License

[MIT](LICENSE)
