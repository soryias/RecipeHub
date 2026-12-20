# Local draft verification

**Date:** 18 December 2026. These results are from the AI-assisted draft tested in the local workspace. They do not establish the student's own development history or the final deployed project's status.

- TypeScript and Vite production build: passed.
- Vitest: 3 files, 14 passing tests.
- Local production build hosted beneath a simulated /recipehub/ repository path: loaded successfully.
- Chromium browser checks at 1280px: recipe loading, search, dynamic detail, unauthenticated access redirect, login, add, edit with prefilled values, delete cancel/confirm, logout and not-found route passed. No browser console errors or uncaught page errors were observed during those checks.
- 375px checks: Home, list, login and recipe detail had no horizontal overflow, and screenshots are included.
- Lighthouse 12.6.0 command-line mobile accessibility audit on local production Home: 100/100.
- Lighthouse 12.6.0 command-line mobile accessibility audit on local production List: 100/100.
- The two raw local reports are in docs/lighthouse/. These are preliminary command-line results, not the Chrome DevTools screenshots required by your coursework. Re-run Lighthouse in Chrome on your own final Home and List pages and include screenshots of the reports.

GitHub deployment, student-authored commit history, personal reflection, final evidence PDF and final submission details have not been completed. The included deployment workflow is configured but must be verified in the student's repository.


## Local preview update — 19 December 2026

The AI-assisted working copy after the recovery and accessibility update passed 36 tests in 9 files and the TypeScript/Vite production build. A controlled Chromium check at 375 px verified the first keyboard Tab stop, skip-link focus, route-change focus, no horizontal overflow on Recipes, network-error retry, and both cancellation and confirmation of recovery from deliberately corrupted storage in an isolated browser. The original recipe file was not altered by the documentation update.

Six updated screenshots in docs/screenshots/current-*.png were captured from this local production preview. They do not demonstrate the remote site or the student's own Chrome DevTools Lighthouse audit. The earlier results above are historical.

Separately, the student supplied terminal output showing 36 passing tests, a successful production build, and a successful push of commit 21dbcb0 on 19 December 2026. This reported local terminal output does not establish that the latest deployment succeeded. The final GitHub Actions run, live routes, mobile/desktop layouts, Lighthouse scores and submission files still need to be verified by the student.
