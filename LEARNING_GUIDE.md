# RecipeHub: your VS Code coursework walkthrough

This is an AI-assisted working project draft, not a completed coursework submission. The brief requires you to understand and explain your own work, record sustained development and provide authentic evidence. Read each file, make meaningful changes and keep a record of what you actually did.

## Step 1 — Open it in VS Code

1. Download and unzip the project.
2. On a Mac, start VS Code and select File → Open Folder. Choose the extracted RecipeHub folder containing package.json.
3. In VS Code, open Terminal → New Terminal. Type:

```bash
node -v
npm -v
npm ci
npm run dev
```

Use Node.js 22 or newer. If node or npm is missing, install Node.js first. Use the terminal link shown by Vite. Do not open index.html directly; JSX needs Vite.

The file at src/main.tsx mounts React into the HTML element named root. App.tsx defines your routes. HashRouter keeps routes working on a static host. Demonstrate each route before changing the app.

## Step 2 — Understand the data

Open public/data/recipes.json. Each item is an object. Ingredients and instructions are arrays of strings, and cooking duration and servings are numbers. There are 12 records (minimum is 10). Replace several with recipes you know and write the text in your own words.

Open src/types/recipe.ts. The interface Recipe describes the data shape; RecipeDraft describes strings coming from form elements. RecipeInput is the same as Recipe but without id, which is created by the service.

## Step 3 — Data retrieval and Zustand

Open src/services/recipeService.ts and src/store/recipeStore.ts. The service uses fetch to request the JSON file, checks response.ok, parses and validates the result. The store uses async/await and try/catch, representing idle, loading, success and error explicitly. CollectionState renders the correct UI. Global data is shared across the list, detail and dashboard. Mutations create a new array instead of editing the original array, and localStorage persists it.

Try an error: open Chrome DevTools → Network, block the recipes.json request (or temporarily rename the JSON file), reload, and capture the error state. Restore the file/request and retry. For loading evidence enable network throttling. For empty results type an unknown ingredient.

## Step 4 — Components and props

RecipeCard accepts a Recipe prop. RecipeGrid composes many RecipeCards. Field provides a label, hint and error around each form input. StatusPanel handles loading/error/empty states. Button supplies consistent action styles. PageHeading supplies repeated page structure. CollectionState reuses the global asynchronous state UI. RecipeForm is reused for both create and edit. Look at two usage locations for each reusable component; explain the prop type and responsibility.

## Step 5 — Routes and CRUD

Open App.tsx and the page files. Inspect:
- Home and list: useRecipeStore gets recipes.
- Read: useParams gets id from the URL.
- Create: /recipes/new passes fields through validation and calls add.
- Update: /recipes/:id/edit converts existing data into a form draft and calls update.
- Delete: dashboard opens a native modal dialog and calls remove only after confirmation.

Login via the demo details on the login page. Create a new recipe, view it, edit its title and time, refresh and verify the saved recipe remains. Log in again, delete your new recipe, try cancel first, then confirm. Capture these screens yourself. Use your own sample record rather than my example.

## Step 6 — Local state and validation

Read RecipeForm.tsx and utils/validation.ts. Controlled inputs have both value and onChange. useState stores draft, touched fields and errors; onBlur marks fields touched. The pure validateRecipe function checks seven fields. Object.keys(errors).length controls the disabled button. The submit handler also prevents invalid submission. toInput converts number strings to numbers and splits multiline text into arrays.

Try blank text, a two-letter recipe name, missing category, short description, negative/fractional time, zero servings, one ingredient and one instruction. Then enter reasonable valid fields and verify saving.

## Step 7 — Login and protected routes

Open services/authService.ts, store/authStore.ts and components/RequireAuth.tsx. Demo login sends values to a fake async service. It returns a random string token and expiry, not a signed JWT. Zustand holds the session in memory. When protected route is visited without valid session, Navigate redirects to login; the previous path is saved. Logout clears session; refresh clears it too. A timer ends expired sessions.

Never enter real credentials. Client-side security cannot protect a real backend. Explain XSS and why memory storage reduces persistence but does not prevent script misuse.

## Step 8 — Styling/accessibility

Open styles.css. The layout uses Grid and Flexbox. The desktop layout has three recipe columns; at 900px it becomes two and at 600px one. Check Chrome DevTools Toggle Device Toolbar at 375px and 1280px. Check long content, form alignment and buttons. Navigate using Tab, Shift+Tab, Enter and Escape. Confirm keyboard focus and the skip link work.

For the coursework, run Chrome DevTools Lighthouse using Mobile preset on BOTH Home and All Recipes. Record actual accessibility scores (90+ is the target). Address any issues, rerun, then screenshot the final reports.

## Step 9 — Tests

```bash
npm test
npm run build
```

src/tests/validation.test.ts checks pure logic. service.test.ts mocks fetch and verifies failure and CRUD persistence. components.test.tsx renders actual UI with React Testing Library. Reading the tests will help you prepare for a viva. Add your own at least one regression test for an improvement you make. Screenshots must show actual passing output.

## Step 10 — Genuine Git history

If the repository does not exist yet, create one from GitHub (a public repository if acceptable to you, no personal details). On your Mac:

```bash
git init
git add .
git commit -m "Import AI-assisted RecipeHub project draft"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/recipehub.git
git push -u origin main
```

Use your actual username. GitHub may ask you to authenticate. This first commit accurately describes the starter draft. Do not manufacture or backdate commits. The brief requires at least 10 meaningful commits over time. After each genuine improvement, review the change, run tests, then commit, for example:

```bash
git status
git diff
npm test
git add src/utils/validation.ts src/tests/validation.test.ts
git commit -m "Improve recipe validation and test edge cases"
git push
```

Possible real improvement milestones (do the work before committing):
1. Import draft (above).
2. Add your own original recipe records and descriptions.
3. Improve category/filter behaviour and test it.
4. Refine visual design and mobile spacing.
5. Improve validation (e.g. duplicate recipe warning), add corresponding test.
6. Improve error recovery and add a test for storage failure.
7. Add a favorite or saved-recipe feature, test it and document it.
8. Improve accessible interaction following your Lighthouse results.
9. Verify deployment and correct any discovered configuration issues.
10. Update README with your own screenshots, real URL, declaration and reflection.

Your actual sequence may differ. Keep meaningful increments, not ten empty commits.

## Step 11 — GitHub Pages

The provided workflow runs npm ci, npm test, npm run build and deploys dist. Use repository Settings → Pages → Source → GitHub Actions. Check your Actions result. Click the deployed URL shown by Pages, check desktop/mobile and reload a dynamic route. If branding or routing breaks, inspect console and Network tabs; verify the relative Vite base and hash routes. Do not claim deployment until you verify it.

## Step 12 — Evidence and submission

Use EVIDENCE_CHECKLIST.md to prepare the Word document with captioned screenshots, own explanations and reflection. Export as StudentNumber_Evidence.pdf (below 10 MB). Fill submission.txt with your actual repo, deployed URL and full final commit hash:
```bash
git rev-parse HEAD
```

The submission.txt file deliberately stays outside Git tracking so recording the hash does not create a different commit. The final source must match the last deployed commit.

Copy the source into a separate submission folder, include README, package-lock, .gitignore, public and src, configuration and workflow, submission.txt and your evidence PDF. Exclude node_modules, dist and .git. Zip that folder (your student number prefix), inspect ZIP contents and upload to Blackboard by 7 January 2027 at 1 pm.

## Questions to practise for your viva

- Why did you use HashRouter instead of BrowserRouter?
- What is the difference between props, local state and global state?
- Why is a JSON fetch asynchronous? What does response.ok check?
- How does a recipe get a unique ID and why does React need a key?
- How does the form prevent invalid submission?
- What changes after a create/update/delete? Why do you return new arrays?
- What happens if a localStorage write fails?
- Where is the demo token stored and what would real security require?
- How do you test user interactions without a real backend?
- Which improvements did you personally make and what did you learn?

Explain each in your own words. Do not submit code you cannot explain.
