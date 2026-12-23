# BreakLab

[Open the workshop](https://breaklab-three.vercel.app/) · [Contribute a lab](CONTRIBUTING.md) · [Browse issues](https://github.com/d1vyom/BreakLab/issues)

**Why did my shopping cart disappear after a refresh?** BreakLab turns small bug reports into interactive debugging exercises. Try the broken app, capture evidence and decide whether a fix holds up. No sign-in, API key or server-side code execution.

## Your first investigation

Open [Vanishing cart](https://breaklab-three.vercel.app/#/lab/vanishing-cart/detective), add a notebook twice and press **Reload shop**. Compare the last two events. When did the quantity first go wrong? Reloading your browser instead will resume the workshop.

| Role | What earns a pass |
| --- | --- |
| Detective | Reproduce the symptom and identify the first unexpected event and its cause. |
| Tester | Build a regression case that fails on the original and passes on the reference. |
| Developer | Edit JavaScript and pass the fixtures plus any accepted regression case. |
| Reviewer | Run a proposed patch and justify your verdict with evidence. |

Start in any role. Only Developer requires writing code. Complete all four to unlock a debrief. Try [Coupon boundary](https://breaklab-three.vercel.app/#/lab/coupon-boundary/tester) to probe a discount threshold or [Stale search](https://breaklab-three.vercel.app/#/lab/stale-search/reviewer) to test out-of-order responses.

Drafts and progress stay in the current browser profile for this site. Copy important edits before clearing site data. Changing your code or accepting a different regression case means you need to pass Developer again.

## Run locally

Use Git, Node.js **24.18.1** (see [.nvmrc](.nvmrc)) and npm **12.2.2**. With Node active, use `npm install -g npm@12.2.2` if your npm version differs.

```sh
git clone https://github.com/d1vyom/BreakLab.git
cd BreakLab
npm ci
npm run dev
```

Open the local URL printed by Vite. There are no environment variables or database migrations.

## Check your changes

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install
npm run test:e2e -- --workers=2
```

Vitest checks the catalog, runs the lesson code against expected snapshots and tests grading and progress. To run just the cart audit, use `npm test -- src/content/catalog.test.ts -t "audit lab vanishing-cart$"`. All manifests must parse even when selecting one test.

Playwright starts a development server and a fresh production preview on ports 5317 and 5318. It runs Chromium, Firefox and WebKit. Use `npm run preview` after a build to inspect the static site yourself.

### Troubleshooting

- **A browser executable is missing.** Run `npx playwright install` again after dependency updates. On Linux use `npx playwright install --with-deps` for required system libraries.
- **A test sees old content.** Stop other servers on 5317 and 5318 before running the browser suite.
- **The JavaScript engine won't load.** Serve the app over HTTP locally or HTTPS in production. Check that the worker and WASM files load from the same origin. Opening `dist/index.html` directly will fail.
- **Progress is session-only.** Check whether browser storage is blocked or full. Save a copy of the draft before leaving.

## How it works

Vite bundles a React and TypeScript interface with a CodeMirror editor. [Lab folders](labs) supply JSON controls, fixtures and JavaScript loaded as text. [Content validation](src/content) uses Zod. A [worker](src/runner) runs JavaScript in QuickJS WebAssembly. [Grading](src/grading) compares the results outside the interpreter and [session logic](src/session) tracks local evidence. Answers ship with the site, so use BreakLab for practice.

## Production deployments

The [Checks workflow](.github/workflows/checks.yml) runs on pull requests and pushes to main. Only a push to main that passes validation and all three browser jobs can advance the production branch. Vercel tracks that branch. Keep it reserved for the workflow. No Vercel access token is stored in GitHub.

The deploy job checks [the live commit](https://breaklab-three.vercel.app/version.txt) before it reports success. If CI fails, fix the failing check and rerun it. If production has already advanced but the version is missing, check the Vercel build logs, redeploy that commit in Vercel if needed, then rerun the failed job. To roll back, revert the change on main through the same checks.

## Community

Suggest a test case, report a keyboard obstacle or design an original exercise. Start with the [author guide](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md). Ask public questions in [GitHub Issues](https://github.com/d1vyom/BreakLab/issues). Follow the [private reporting process](SECURITY.md) for security concerns.

[MIT license](LICENSE)
