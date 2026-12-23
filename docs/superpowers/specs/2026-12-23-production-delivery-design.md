# BreakLab production delivery

Approved 23 December 2026. Vercel tracks the production branch of d1vyom/BreakLab. The default branch remains main. Direct Git deployment of main could release failing changes. A separate deployment token would require credential rotation. The chosen design uses a fast-forward from GitHub Actions with no stored Vercel token.

## Contract and verification plan

1. Test the workflow guards with mocked GitHub responses. PRs and feature pushes cannot release. A stale main run must leave production alone. An up-to-date rerun must be safe.
2. Run a dedicated job only on this repository's main pushes after validation and the complete browser matrix succeed. Grant contents write only to that job. Use the tested SHA directly and never force a ref update.
3. Build a version file from Vercel's commit metadata. Verify the public URL serves that exact SHA before reporting deployment success. Fail visibly on a timeout.
4. Verify with a real main run, the GitHub branch refs, Vercel deployment status and a signed-out browser check. Keep Git previews disabled on other branches. Do not push manually to production.
