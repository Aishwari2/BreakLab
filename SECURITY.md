# Security policy

Report vulnerabilities in the current release or main branch through [GitHub private vulnerability reporting](https://github.com/d1vyom/BreakLab/security/advisories/new). Keep details out of public issues, pull requests and screenshots.

Include the affected URL or commit, browser and OS, expected and observed behavior, impact and minimal reproduction using fictional data. Remove credentials, personal details and unrelated drafts. Please coordinate disclosure with the maintainer while the report is investigated and a fix is tested.

## What to report

- Learner code reaching browser APIs, another origin or data outside its exercise.
- Resource limits or cancellation failing to contain a lesson.
- Untrusted content executing as application code or access to credentials through a build.

Intentional logic errors in lesson originals and visible reference solutions are part of the workshop. Report incorrect grading or confusing instructions through [Issues](https://github.com/d1vyom/BreakLab/issues) if they carry no security risk.

## Maintainer safeguards

Keep lesson sources as text. Run them only through the isolated interpreter and validate returned state in the host. Use fictional examples and keep secrets out of the client. Review changes to dependencies, workflows and deployment configuration separately. Run untrusted PRs with read-only permissions and no deployment credentials. Verify the built worker, WASM assets and recovery tests before promoting a reviewed commit.
