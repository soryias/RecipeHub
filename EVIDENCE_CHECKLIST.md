# Evidence PDF planning template

Create a Word document and export it as StudentNumber_Evidence.pdf (under 10 MB). Use these headings and replace planning prompts with concise descriptions in your own words and current screenshots from your actual project. The spec requires captions, not screenshots alone. Do not invent results. If something is missing, write “Not implemented” and why.

## Cover page
Name: [your name]  
Student ID: [your student ID]  
Module: 5COSC026W  
Domain: Recipe Collection  
Repository: [verified URL]  
Deployed URL: [verified URL]  
Submission date: [actual date]

| Section | What to explain | Screenshots to capture |
|---|---|---|
| 1. Project Overview | App purpose, structure, JSON with 12 records | VS Code folder tree and JSON excerpt |
| 2. Components and Composition | Button, Field, PageHeading, StatusPanel, RecipeCard, RecipeGrid, RecipeForm; props and reuse | Short code excerpts and two usage locations |
| 3. Data Consumption and Service Layer | fetch, validation, asynchronous status, retry and empty state | service excerpt, throttled loading, failed fetch, empty search |
| 4. Routing and Navigation | Layout, dynamic and protected routes, HashRouter, 404 | routes excerpt plus home, list, details, 404 |
| 5. CRUD Functionality | Create, read, update, delete, local persistence and failure feedback | add, detail, edit prefill, saved result, delete confirmation and result |
| 6. Forms and Validation | useState, controlled inputs, seven field checks, unique recipe name, error and disabled button | invalid touched fields, valid form, enabled save |
| 7. Authentication and Protected Routes | fictional login, token, logout, expiration, redirect, XSS limits | redirected login, logged in dashboard, logout, RequireAuth excerpt |
| 8. State Management | Zustand recipes/auth/favourites; useState UI; JSON is external and cached | store excerpt, local form/filter code |
| 9. Responsive Design | Grid/Flexbox, 900/600 px breakpoints | desktop at ~1280px and mobile at ~375px |
| 10. Accessibility | landmarks, labels, skip link, keyboard focus, native dialog | Chrome DevTools Lighthouse Mobile Home report AND List report, Tab focus screenshot |
| 11. Testing | Vitest setup, UI and data coverage, real output | test excerpt and your passing npm test screenshot (36 tests across 9 files after update 9) |
| 12. GitHub Repository and Commit History | repository structure, sustained meaningful commits, .gitignore | actual GitHub repo, history, ignore file |
| 13. GitHub Pages Deployment | workflow, relative base, HashRouter and any resolved issues | working live app URL, live subroute, Pages settings and successful Actions |
| 14. Reflection | 250–400 words in your own voice, learning, challenges, improvements, AI, memory-only token and risks | Optional supporting evidence; reuse reflection in README |

## Caption pattern

Figure 1. [What is visible] — [which specific feature or behaviour this proves].

Keep screenshots readable, avoid personal details and do not capture node_modules. A screenshot of a local draft does not demonstrate deployment. Capture actual deployed URLs and actual GitHub history after you have completed those steps.

## Practical final verification on your Mac

Use a fresh local development server or the deployed site. Use only fictional demo account details and temporary recipes. Remove the temporary recipe once CRUD testing is complete. Do not restore the whole collection simply to test errors.

1. Open the live link from the README. Check the latest GitHub Actions run is green and corresponds to your final commit.
2. Visit Home, Recipes, Favourites, a recipe detail, login and an invalid URL (append #/does-not-exist to the live base). Verify cards, filters, sorting and links.
3. While logged out, open My collection. Verify redirect to login. Use Fill demo details and Log in. Create a uniquely named temporary recipe, open it, edit it, refresh to see persistence, and delete it. First cancel a deletion, then confirm. Capture the results. Log out and verify My collection is protected again.
4. Toggle a favourite, open Favourites, refresh, and confirm it persists. Toggle it off again. Try an unknown search term for the empty state.
5. For loading and error evidence, use Chrome DevTools Network throttling on a local server. To safely simulate an error, block only the recipes JSON request, reload and capture the error/Retry; unblock the request and click Try again. Do not delete local storage to fabricate a failure.
6. For responsive evidence, use Chrome DevTools device toolbar and choose Responsive, then set width 375 px and 1280 px. Capture Home and Recipe List; verify no horizontal scrolling or clipped controls.
7. For keyboard evidence, reload Home in a fresh tab, press Tab to expose Skip to content, capture the focused link, then press Enter. Test keyboard navigation to links and buttons.
8. In Chrome DevTools, open Lighthouse, choose Mobile and Accessibility, and analyse the Home page. Screenshot the scores. Then navigate to Recipes and repeat. Report the actual current scores; older draft reports are not final evidence.
9. Capture your own terminal with `npm test` and the build result. Capture code snippets where relevant, not entire source files.
10. Complete the reflection in your own words (250–400 words); reuse the exact same text in README and the evidence document. Read and verify the AI declaration. Confirm the README screenshots match your version.

## Final packaging (only after your final commit and evidence PDF)

1. Export Word to PDF using your actual student number in StudentNumber_Evidence.pdf. Verify the PDF opens, every screenshot is readable and captioned, and file size is below 10 MB.
2. Copy the PDF into your RecipeHub folder. Ensure your final README has the reflection and your AI declaration.
3. Commit and push final repository files. Confirm Actions deploys that commit. Check `git status`, `git log --oneline` and `git rev-parse HEAD`.
4. Create submission.txt containing the two URLs and the complete final hash from `git rev-parse HEAD`. Do not add submission.txt to Git (it is ignored to avoid changing the hash).
5. Package the committed source, lockfile, configuration, documentation, submission.txt and PDF. Avoid node_modules, dist, .git and any secret files. You can use git archive from your RecipeHub folder for the tracked project and then append the PDF and submission.txt:

```bash
# Replace STUDENT_NUMBER with your own student number.
student=STUDENT_NUMBER
zipfile="$HOME/Desktop/${student}_Coursework.zip"
git archive --format=zip --output="$zipfile" HEAD
zip -j "$zipfile" submission.txt "${student}_Evidence.pdf"
unzip -l "$zipfile"
```

This packages the actual final committed source, not a development folder containing node_modules. Confirm any required documentation or screenshots are tracked before running git archive. Open the ZIP to inspect the contents before uploading to Blackboard. The specification states the deadline is 1 pm on 7 January 2027.
