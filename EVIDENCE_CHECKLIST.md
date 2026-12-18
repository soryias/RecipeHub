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
| 1. Project Overview | App purpose, structure, JSON with 12+ records | VS Code folder tree and JSON excerpt |
| 2. Components and Composition | Button, Field, PageHeading, StatusPanel, RecipeCard, RecipeGrid, RecipeForm; props and reuse | Short code excerpts and two usage locations |
| 3. Data Consumption and Service Layer | fetch, validation, asynchronous status, retry and empty state | service excerpt, throttled loading, failed fetch, empty search |
| 4. Routing and Navigation | Layout, dynamic and protected routes, HashRouter, 404 | routes excerpt plus home, list, details, 404 |
| 5. CRUD Functionality | Create, read, update, delete, local persistence and failure feedback | add, detail, edit prefill, saved result, delete confirmation and result |
| 6. Forms and Validation | useState, controlled inputs, seven rules, error and disabled button | invalid touched fields, valid form, enabled save |
| 7. Authentication and Protected Routes | fictional login, token, logout, expiration, redirect, XSS limits | redirected login, logged in dashboard, logout, RequireAuth excerpt |
| 8. State Management | Zustand shared data/auth; useState UI; JSON is external and cached | store excerpt, local form/filter code |
| 9. Responsive Design | Grid/Flexbox, 900/600 px breakpoints | desktop at ~1280px and mobile at ~375px |
| 10. Accessibility | landmarks, labels, skip link, keyboard focus, native dialog | Chrome DevTools Lighthouse Mobile Home report AND List report, Tab focus screenshot |
| 11. Testing | Vitest setup, UI and data coverage, real output | test excerpt and your passing npm test screenshot |
| 12. GitHub Repository and Commit History | repository structure, sustained meaningful commits, .gitignore | actual GitHub repo, history, ignore file |
| 13. GitHub Pages Deployment | workflow, relative base, HashRouter and any resolved issues | working live app URL, live subroute, Pages settings and successful Actions |
| 14. Reflection | 250–400 words in your own voice, learning, challenges, improvements, AI, memory-only token and risks | Optional supporting evidence; reuse reflection in README |

## Caption pattern

Figure 1. [What is visible] — [which specific feature or behaviour this proves].

Keep screenshots readable, avoid personal details and do not capture node_modules. A screenshot of a local draft does not demonstrate deployment. Capture actual deployed URLs and actual GitHub history after you have completed those steps.
