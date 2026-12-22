# BreakLab | Product and architecture design

23 December 2026 · Proposed for approval · Release target 29 December 2026 IST

## Product contract

An early JavaScript learner should be able to reproduce a disappearing cart within two minutes, prove the bug with a test, fix it and explain why a plausible patch fails. Someone who has never written code can start with Detective, Tester or Reviewer. A contributor can add a lab using existing controls in one folder. The release requires three complete labs and twelve independently playable role paths.

Approved scope includes interactive mini apps, isolated JavaScript editing, progress on this device and a hosted release. The layout, contracts, limits and grading rules below are proposed engineering decisions. No sign-in, payments, rankings, arbitrary websites, third-party execution service, Python runtime or cloud storage. No simulated passes or links to unfinished screens. Exercises use fictional data. Assessment is for practice and answers are discoverable in the static bundle.

### Approaches

- **Selected** — Browser JavaScript editor and isolated interpreter. Real code changes drive a controlled UI. Startup cost and isolation checks are the main risks.
- A menu of predefined fixes is simpler to grade but prevents independent solutions.
- A hosted multilingual service expands language choice and adds operational, abuse-prevention and availability work outside this release.

Use one shared workbench. Each lab supplies data and source text. Custom React mini apps would allow bespoke interactions but require reviewing executable UI for every submission.

## Interaction design

### Library · #/

Start with an actionable report. On a return visit, feature the most recently visited unfinished lab and its last role. When all labs are finished, feature the last debrief and offer replay. List all three once, with concept, difficulty, author and earned roles. Keep direct role links available. Hide no exercise behind completion.

~~~text
BreakLab                                  Labs    Contribute    GitHub

01 / State persistence                                      Easy
Why did my cart disappear after refresh?
Add an item, reload the shop and trace what changed.
[ Start investigating ]                           0 of 4 roles complete

02   Coupon boundary       Conditions       Easy          0 / 4
03   Stale search          Event ordering   Intermediate  0 / 4
~~~

### Workbench · #/lab/<id>/<role>

~~~text
‹ All labs     01   Vanishing cart                     1 / 4 completed
✓ Detective      [ Tester ]        Developer           Reviewer
----------------------------------------------------------------------
SHOP  /  Original                 | Write a regression test
Notebook       [ Add ]            | 1  Add notebook              [×]
Pencil         [ Add ]            | 2  Reload shop               [×]
                                  | [ Add step ]     [ Use replay ]
Cart · Empty                      | Notebook quantity  equals  [1]
[ Reload shop ] [ Clear cart ]    | [ Check test ]      Hint 1 of 3
----------------------------------------------------------------------
Evidence    2 events                                 [ Restart shop ]
1   Add notebook          0 → 1
2   Reload shop           1 → 0       Expected 1       [ Inspect ]
~~~

The sketch shows an attempted test. Before an assertion, show only observed values. Use the role name in lowercase in links. Use the URL as navigation authority. Unknown IDs or roles show a recovery screen with All labs. Restore focus to the new heading on navigation. Back and Forward preserve drafts. A shared link starts with the recipient's local data.

| Role | Starting view and primary action | Feedback and pass rule |
| --- | --- | --- |
| Detective | Original app, empty trace, report. Select a numbered event and a cause from three lab-specific choices. **Check diagnosis** | Replay from initial state. Require the target symptom, first divergent observable transition versus reference and correct cause. Point to the missing condition or suggest comparing adjacent events on failure |
| Tester | Blank ordered steps or copy the original replay. Add, remove and reorder with buttons. Choose one public field and typed equality value. **Check test** | Validate the whole trace. Original must return a different value and reference must equal the expectation. Display both results. Reject crashes, invalid steps, always-green and always-red tests |
| Developer | CodeMirror with original function or saved draft. **Run checks** runs all fixed fixtures plus the accepted learner case. Try draft replays current steps or the canonical example against edited source | Show actual, expected and first failing event per case. All checks must pass. Running an example alone never awards credit. Keep original available as a read-only comparison |
| Reviewer | Original versus candidate line diff with textual added and removed labels. **Run evidence** runs suite or a chosen case. Choose approve or request changes, select a reason and **Submit review** | Rejection requires a real failing case and rationale matching the defect. Approval requires a passing full suite and matching reason. Require both coupon decisions independently. No credit from verdict alone |

Each role keeps its own trace. Label active variant on the app. Developer starts on original until Try draft succeeds, then interactions replay the draft. Editing invalidates that preview and labels previous results stale. Reviewer uses only the current candidate. For direct entry offer an explicit Load example in Tester, Developer and Reviewer. Never pre-solve Detective. Require a passing action before offering Continue to the next incomplete role.

Hints disclose symptom, state and logic in order. Reveal solution requires confirmation and only changes visibility. At 4/4 open **#/lab/<id>/debrief** with the cause, minimal reference diff, preventing test, candidate pitfalls, author links and next unfinished lab. Before completion this route shows progress and Resume. After the last lab offer Contribute and Library. **#/contribute** explains the folder format, links to the annotated cart, author guide, issue list and a prefilled proposal on GitHub. No fabricated counts.

### Visual system and accessible behavior

- Use a restrained workshop layout with continuous surfaces, divider lines and numbered labels. Background #F6F8F7, panels #FFFFFF, ink #152824, secondary #465B55, action #00695C with white text, warning #854900 and error #A32626 on white. Pair every color with text or an icon. Use a visible 3px focus ring with a contrasting gap.
- System sans, 16/24 body, 14/20 labels, 32/40 report, 14/22 system mono for code and values. Use 4, 8, 12, 16, 24 and 32px spacing. Controls at least 44px tall. No remote fonts. Use a book and pencil shelf, receipt and result list as distinctive app surfaces.
- At 960px and above use a centered 1280px maximum width with 32px gutters, 40% app and 60% task. Evidence spans both columns. Below 960px use a single document, 16px gutters, a wrapping two-by-two role nav and jump links between app, task and evidence. Keep Run reachable above the editor. At 320px allow internal code scrolling only. Stack diffs on narrow screens.
- Use native links for roles with current-page semantics. Provide keyboard equivalents for every action, explicit field labels, an editor exit instruction and accessible plain-text editing fallback sharing the draft. Escape releases editor Tab handling. Announce final outcomes politely once, focus invalid controls, preserve focus on rerun and restore it after dialogs. Respect reduced motion. No hover-only help.
- Loading shows engine status with retry on failure. Stop cancels without scoring. Restart simulation clears that trace only. Restore original confirms draft replacement. Clear lab data confirms permanent loss of this lab's progress. Show saved, saving or session-only state visibly.

## Challenge definitions

Each lab exposes a synchronous JavaScript function named **step(state, action)** returning the entire next JSON state. Host creates initial state, validates actions and derives display values. No timers or live requests. Snapshots are exercise data. Reload shop is a simulated action. Browser refresh resumes BreakLab.

| ID | State, actions and expected behavior | Evidence and review |
| --- | --- | --- |
| vanishing-cart | Two SKU counts for notebook and pencil in cart and saved. Start zero. Add increments both copies, Clear zeros both, Reload restores saved. Broken Reload zeros cart only | Add notebook twice then Reload expects 2. Check mixed items, repeated reload, fresh and cleared cart. Cause is ignoring saved state. Reject a patch seeding one notebook on reload |
| coupon-boundary | Subtotal in paise, selected code and discount. Start at 49900 with no code and zero discount. Choose ₹499, ₹500 or ₹501 and SAVE10 or INVALID. Changing either clears discount. Apply recomputes 10% from original subtotal for SAVE10 at ≥50000. Broken comparison uses strict greater than | Choose ₹500, SAVE10, Apply expects ₹50. Check ₹499, ₹501, invalid and double application. Reject inclusive ₹499 threshold and approve equivalent strict comparison above 49999 paise |
| stale-search | Query, latest ID, pending requests and results. Search ca or cat assigns next host ID and queues a request. Deliver any pending ID once. Clear empties query and results and sets latest to null. Only latest ID may update results. Broken delivery always overwrites | Search ca then cat, deliver 2 then 1. Expect cat results. Check normal delivery, clear while pending and ca → cat → ca. Reject query-only comparison by giving repeated ca requests different versioned results |

For search use deterministic labels with query and request ID, clear results on new search and keep outstanding requests deliverable after Clear. Tester fields include displayed first result or empty string, cart quantity per SKU and displayed discount in rupees. Show units. Fixtures verify full contract state after each event, including pending and saved values. Detective compares visible values only. Limit sequences to 20 actions. Stop on invalid transitions and identify the step. Test grading uses final observable equality. Input schemas and host oracles never depend on the submitted function.

### Reproduction and author contract

Each manifest names a target action and a list of visible field paths. Detective accepts the first visible mismatch on that action in a valid trace if at least one listed field differs and the learner selects that event and the correct cause. Compare every prefix against the reference. For cart use Reload and either SKU quantity. For coupon use Apply and discount. For search use Deliver and first result. An older response displayed while the latest request is pending, overwriting a newer result or arriving after Clear all count. Describe the symptom as “The search shows results for a request that is no longer current.” A final correct state does not erase earlier evidence.

Each fixture declares its actions, full expected reference snapshots and per-variant expectations. A failure expectation names the first mismatching step (one-based), field path and exact wrong value. A pass expectation requires equality throughout. Verify fixtures independently of guest-generated output. Require one canonical Detective trace satisfying the target, at least one control and one counterexample per rejected candidate. CI fails on a different first mismatch, invalid output or exception. Review reasons and cause IDs live in the manifest.

## System boundaries

~~~text
Lab folders → schema + fixture checks → generated catalog
                                            ↓
Hash router → React workbench → session controller ↔ local progress
                    ↑                    ↓
              view + verdict ← validated replay ← worker / QuickJS
~~~

| Owner | Responsibility and interface |
| --- | --- |
| labs/<id>/ | manifest.json with ID, revision, title, difficulty, report, credits, hints, causes, review choices and debrief. Separate view, fixtures and candidate data. Original, reference and patch sources loaded as plain text |
| src/content | Discover fixed filenames at build time. Zod validates IDs, unique choices, revisions, bounded strings, references, field types, action parameters and approved HTTPS credit links. Reject unknown controls and path traversal |
| src/simulation | Trusted declarative controls for buttons, selects, quantity rows, money, lists and pending delivery. Allow only registered field paths and simple formatting. Host owns initial state, event IDs, preconditions and observations |
| src/runner | Typed request contains run ID, lab revision, bounded source and ordered cases. Response contains matching IDs, validated snapshots or a typed failure. No React dependencies |
| src/grading | Pure verdicts from immutable fixtures, case results and explicit choices. Expected values and scoring stay outside guest execution |
| src/session | Scoped reducer owns current lab, per-role events, attempts, draft, test, earned roles and transient run status. Progress adapter handles storage and invalidation |
| src/ui | React, CSS Modules, route views and editor adapter. Render text safely, never arbitrary markup. Lazy-load CodeMirror when needed and worker assets on lab entry |

**Extensibility.** A challenge using existing primitives supplies a bounded state schema, action declarations, view bindings, fixtures and text. Use declarative required-field, enum, numeric range, list and pending-ID checks. New primitives require separate reviewed platform changes. Generate navigation from metadata. CI rejects a reference that fails a case, an original that fails for an unintended reason, a non-discriminating wrong patch or an approved patch that fails. Include a folder-only fourth-lab test before claiming author independence.

### Execution and failure containment

Bundle a pinned, reviewed quickjs-emscripten WASM build locally via Vite. Check package maintenance, license and advisories before adoption. A dedicated Web Worker hosts the interpreter. Never evaluate source in host JavaScript. No host callbacks, imports, DOM, storage, network, timers or credentials inside the guest. Disallow asynchronous results. Use deterministic fixtures and disable guest clock and randomness. Treat every returned byte as untrusted.

1. On every request capture the active lab, revision, source, accepted test and monotonically increasing run ID. Disable overlapping runs. Stop, navigation, edit and reset cancel the worker and invalidate outstanding IDs.
2. Start with 16 KiB source, 20 steps per case, 16 cases per batch, 16 MiB guest heap, 512 KiB stack, 250 ms per case and 64 KiB serialized output per case. Use a fresh context per case, fresh JSON inputs per step and no retained guest state between events. Bound serialization inside the interpreter and validate depth, finite numbers, allowed keys and exact shape before rendering.
3. Enforce interpreter interrupts and a host-side 2 s watchdog per active case with separate 10 s startup timeout. Dispose handles on success and failure. Terminate and replace the worker on cancellation, timeout or resource exhaustion. Ignore stale replies even if they arrive during a new run.
4. Surface distinguishable syntax, runtime, invalid state, resource, load and cancellation outcomes. Preserve drafts and existing earned evidence on infrastructure failure. Never treat an exception as a regression caught. Calibrate budgets on preview without removing caps. Block release if isolation or recovery fails.

### Progress and consistency

Key records by schema version, lab ID and content revision. Store source, validated role traces, hint indices, choices, accepted case, per-candidate decisions and completion evidence. Exclude live workers, running flags and raw interpreter output. Save drafts after 300 ms idle and flush on route change or page hide. Save accepted verdicts immediately. Validate records on read, isolate corrupt entries and retain stale drafts for explicit recovery without transferring credit. Storage failure keeps the session usable with a persistent warning.

Developer credit belongs to the exact source and accepted test. Editing source or accepting a different test clears that credit immediately. Editing a pending test leaves the previous accepted case active until replacement. Failed attempts never overwrite an accepted case. Other role passes persist through replay. Derive counts from current evidence. New revisions require revalidation. In another tab detect external updates and offer reload or keep this tab before overwriting unsaved work.

## Verification and delivery

Use Superpowers TDD for behavior. Observe the intended failure, implement the smallest passing change, refactor and rerun. Keep faulty lesson code as positive evidence of the correct detection mechanism. Pin Node and npm versions at implementation kickoff and commit the lockfile.

| Gate | Required evidence |
| --- | --- |
| Dec 24 · Runner | Production HTTPS preview loads worker and WASM. Cart fails and passes as expected. Check unavailable host APIs, loop, memory, oversized output, cancellation, bad JSON and successful next run |
| Dec 25 · Cart | Playwright completes all four roles independently and in sequence. Reject guessing, impossible assertions, broken code and unsupported review. Editing invalidates Developer. Refresh resumes |
| Dec 26–27 · Content | Vitest checks every fixture and patch, schema rejection and folder discovery. Testing Library checks hints, reset, navigation, corrupt storage and keyboard controls. All twelve journeys work. Author guide and setup verified from clean checkout |
| Dec 28 · Candidate | Chromium, Firefox and WebKit journeys, 390px and 1280px layouts, 320px overflow, keyboard-only flow, 200% zoom, reduced motion, axe and manual announcements. Check cold start, deep links, real signed-out app and contributor links |
| Dec 29 · Release | All required CI green on release commit. Verify public URL, complete cart on production, open other labs, verify assets and deep links. Record tag, deployed SHA, rollback deployment and actual device coverage |

Use GitHub Actions with read-only repository access, locked install, lint, type check, content checks, tests and build. Fork checks get no secrets, write tokens or deployment permissions. Review dependency and workflow changes separately. Deploy reviewed main commits to Vercel as a static site. Constrain scripts, workers and connections to local assets with the minimum WASM permission verified in preview. Disallow embedding and plugins. No client secrets. If production fails, restore the previous verified deployment and repeat smoke tests. For a first release with no rollback, hold promotion until preview passes.

Publish README setup, CONTRIBUTING with annotated cart and validation instructions, conduct and security policies, issue forms, PR checklist and contact links. Require original examples, test evidence and consent for credits. Limit concurrent assignments to four with one core change. Target feedback in two working days. Freeze features after Dec 27. Defer decoration before functionality. Any reduction in labs or roles requires owner approval.

The public repository is [d1vyom/BreakLab](https://github.com/d1vyom/BreakLab), distributed under MIT. Use [GitHub Issues](https://github.com/d1vyom/BreakLab/issues) for public contact. Keep sensitive security reports private. The repository owner controls release access and has requested deployment by December 29. Event registration remains separate.

Implementation choices left to the builder include exact dependency versions after compatibility checks, internal component names, diff renderer and fixture file splitting. Record any changes to user-visible grading rules or safety limitations for review.
