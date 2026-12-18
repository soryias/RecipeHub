# RecipeHub

RecipeHub is a responsive React and TypeScript single-page application for browsing and managing a collection of recipes. It uses static JSON data and simulated client-side CRUD and login, without a backend.

**Module:** 5COSC026W Advanced Client-Side Development

**Live website:** [Replace with your verified GitHub Pages URL after deployment.]

## Installation and development

Install Node.js 22 or newer and Git. In a VS Code terminal opened in the RecipeHub folder:

```bash
npm ci
npm run dev
```

Open the localhost address printed in the terminal (usually http://localhost:5173). Stop the development server with Ctrl+C. The lockfile pins dependencies, so use `npm ci` for reproducible installation.

```bash
npm test        # Run all Vitest tests once
npm run build   # Type-check and build for deployment
npm run preview # Preview the production build
```

## Demo account

- Email: `demo@recipehub.test`
- Password: `recipe123`

These are deliberately fictional public demo values. Do not enter real credentials.

## Features

- 12 recipe records loaded asynchronously from `public/data/recipes.json`.
- Home, searchable list, dynamic details, login, protected dashboard, create/edit forms and catch-all not-found page.
- Search name, description and ingredients, filter by category, sort and paginate.
- Create, read, update and delete recipes with confirmation and operation feedback.
- Seven recipe validation rules; controlled forms, inline field-level errors and disabled invalid submissions.
- Simulated login with random token, logout, intended-route redirect and 30-minute expiry.
- Local recipe persistence; records remain across refreshes in the same browser.
- Responsive layouts, landmarks, associated labels, keyboard focus, skip link and accessible confirmation dialog.
- Vitest and React Testing Library unit and component tests.

## Project structure

```text
RecipeHub/
├── public/data/recipes.json
├── src/
│   ├── components/   Reusable UI and route guards
│   ├── pages/        Route-level screens
│   ├── services/     JSON retrieval, CRUD and simulated login
│   ├── store/        Zustand stores
│   ├── types/        TypeScript model and draft types
│   ├── utils/        Validation and conversion functions
│   ├── tests/        Unit/component tests
│   ├── App.tsx       Route definitions
│   ├── main.tsx      React entry point and HashRouter
│   └── styles.css    Responsive and accessible styling
├── .github/workflows/deploy.yml
├── vite.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Data structure and service layer

The JSON file represents external (server) state. Every record has an ID, title, category, description, cooking duration in minutes, number of servings, ingredients array and instructions array. Example:

```json
{
  "id": "example",
  "title": "Vegetable pasta",
  "category": "Dinner",
  "description": "A simple pasta dish with vegetables.",
  "minutes": 25,
  "servings": 2,
  "ingredients": ["Pasta", "Tomatoes"],
  "steps": ["Cook the pasta", "Mix with the tomatoes"]
}
```

`recipeService.ts` uses fetch, checks the HTTP response, and validates the JSON model at runtime. It reads a browser-saved collection if one exists. The asynchronous CRUD functions persist complete collections into localStorage; write failures are reported instead of silently discarding changes. The file itself is never modified. Because the app is static, recipe changes are not shared between browsers or users. The original data file is fetched on initial load; the same connection is needed even if saved edits exist.

The `useRecipeStore` Zustand store caches recipes, tracks initial loading/error state and serializes mutations. It exposes actions for load, reset, add, update and remove. Local component state holds temporary UI concerns such as filters, current form values, touched fields and dialog selection. Global state is used only for data and authentication needed by multiple routes.

## Routes

| Route | Explanation |
|---|---|
| `/#/` | Home and featured recipes |
| `/#/recipes` | Filtered, paginated list |
| `/#/recipes/:id` | Dynamic recipe details |
| `/#/login` | Demo login |
| `/#/dashboard` | Protected collection |
| `/#/recipes/new` | Protected create form |
| `/#/recipes/:id/edit` | Protected edit form |
| any other path | Not-found page |

HashRouter means the server always receives the base document URL, so GitHub Pages does not need SPA rewrite rules. Vite's relative base (`./`) supports repository subpaths and local preview.

## Authentication and security limitations

The demo service checks fictional public credentials and issues a random string with a thirty-minute expiry. Zustand stores the session in memory. The protected-route wrapper checks whether a session exists and is valid, and redirects unauthenticated visitors to login. Logout removes the session and navigates to login. Refreshing also clears the session; a timer clears it when expired.

This is not real authentication or authorization. The credential check and data are visible to users, and client state can be manipulated. No secret is stored in the repository. Keeping the token in memory avoids persisting it in localStorage; it does not make the app immune to XSS, as malicious scripts could still act in the browser context. Recipe records are stored separately in localStorage for usability, not security. React renders text with escaping, and the application avoids dynamic HTML insertion. Production would require server-side authentication and authorization, HTTPS, and an appropriate protected session strategy.

## Testing

Vitest runs in a jsdom environment. React Testing Library checks interactions and accessible queries. Tests cover invalid/valid forms, conversion of fields, JSON fetching and failure, malformed responses, persistent CRUD, missing IDs, rendering dynamic links, form prepopulation, filter empty states, protected-route redirects and login/logout.

Run `npm test` after every change and capture your own terminal result for the evidence document. Run `npm run build` to verify TypeScript and the production bundle.

## Screenshots

The following screenshots were captured from the AI-assisted draft's actual local production build, not a deployed GitHub site. Replace or supplement these with screenshots of your own modified project for submission.

![Home page at 1280px](docs/screenshots/home-desktop.png)

![Recipe list at 1280px](docs/screenshots/recipes-desktop.png)

![Recipe details at 1280px](docs/screenshots/details-desktop.png)

[Home at 375px](docs/screenshots/home-mobile.png) · [Recipe list at 375px](docs/screenshots/recipes-mobile.png) · [Login at 375px](docs/screenshots/login-mobile.png)

See [local draft verification](docs/LOCAL_VERIFICATION.md) for test results and preliminary accessibility audits. Run your own Chrome DevTools reports and record your final results.

## Deployment

1. Create a GitHub repository (e.g. `recipehub`) and push your project to the `main` branch.
2. Open repository Settings → Pages, and choose GitHub Actions as the source.
3. The included workflow installs locked dependencies, runs tests, builds Vite and deploys `dist/`.
4. Check the Actions workflow succeeds, open the published URL, and test list, detail, login and protected routes.
5. Replace the live URL placeholder above with the actual URL.

Do not claim successful deployment before checking it.

## Reflection (to be completed by the student)

Write 250–400 words in your own voice based on your actual experience. Address what you built and why, a technical challenge and how you resolved it, what you learned, future improvements, AI assistance and the token-storage choice/security implications. Reuse that reflection in the evidence PDF.

## AI use declaration (update to reflect the final submission)

ChatGPT was used to generate the initial RecipeHub draft, including the React/TypeScript source, seed JSON, CSS, tests and project documentation. The initial draft was substantially (approximately 100%) AI-influenced. Before submission, I must review and understand the implementation, make my own meaningful improvements, run tests myself and update this declaration with an accurate estimate of AI influence in the final code and details of any additional tools used. This is a starting declaration, not a claim that those later activities have already taken place.
