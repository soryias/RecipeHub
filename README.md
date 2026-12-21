# RecipeHub

RecipeHub is a responsive recipe collection website built using React and TypeScript. I chose this project because of my interest in food and cooking. The application allows users to browse recipes, save favourites and manage their own recipe collection.

The website uses JSON data, client-side CRUD operations and a simulated login system without requiring a backend. 

**Module:** 5COSC026W Advanced Client-Side Development

**Live website:** https://soryias.github.io/RecipeHub/

**Repository:** https://github.com/soryias/RecipeHub

## Installation and development

To run RecipeHub locally, Node.js 22 or newer and Git is required. In a VS Code terminal opened in the RecipeHub folder run the following commands:

```bash
npm ci
npm run dev
```

Open the localhost address printed in the terminal to view the website. To stop the development server with Ctrl+C. The following commands are used for testing, building and previewing the application:

```bash
npm test        # Run all Vitest tests once
npm run build   # Type-check and build for deployment
npm run preview # Preview the production build
```
These commands help me to check the application's functionality, identify errors and prepare it for deployment.

## Demo account

To access the recipe management features, use the following demo login details:

- Email: `demo@recipehub.test`
- Password: `recipe123`

The login system is simulated for demonstration purposes and does not require real personal information.

## Features

- A collection of 12 recipes retrieved from a JSON data file.
- Multiple pages, including Home, Recipes, favourites, my collection, login, individual recipe details. 
- Search, category filtering, sorting to help users find recipes easily.
- Responsive food-image hero and local WebP recipe illustrations, with alternative text and a recipe-card fallback when images are unavailable.
- Create, read, update and delete recipes with confirmation and operation feedback.
- Controlled forms with seven field checks, duplicate-name detection (ignoring capitalisation and repeated whitespace), inline field-level errors and disabled invalid submissions. Duplicate names are also rejected by the create/update service.
- Simulated login with random token, logout, intended-route redirect and 30-minute expiry.
- Local recipe persistence; records remain across refreshes in the same browser.
- Favourite buttons, a dedicated favourites page and localStorage persistence of selected recipe IDs.
- Loading, empty and error states with retry; a confirmed recovery option for unreadable saved recipe data.
- Accessibility features, including responsive layouts, associated labels, keyboard focus and accessible confirmation dialog.
- Vitest and React Testing Library unit and component tests.

## Project structure

```text
RecipeHub/
├── public/
│   ├── data/recipes.json
│   └── images/       Local WebP illustrations
├── src/
│   ├── components/   Reusable UI and route guards
│   ├── pages/        Route-level screens
│   ├── services/     JSON retrieval, CRUD, favourites storage and simulated login
│   ├── store/        Zustand stores
│   ├── types/        TypeScript model and draft types
│   ├── utils/        Validation and conversion functions
│   ├── tests/        Unit/component tests
│   ├── App.tsx       Route definitions
│   ├── main.tsx      React entry point and HashRouter
│   └── styles.css    Responsive and accessible styling
├── docs/             Screenshots and verification notes
├── .github/workflows/deploy.yml
├── vite.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

## Data structure and service layer

RecipeHub stores its original recipe data in a JSON file. Each recipe contains a unique ID, name, category, description, cooking time, number of servings, ingredients and cooking instructions. 
An example of this is shown below:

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

The `recipeService.ts` is responsible for retrieving data using fetch API and handling CRUD operations. It also checks whether the retrived data is valid and displays an error message if something goes wrong.

Since the application does not have a backend, recipe changes are saved using LocalStorage. This allows users to keep their recipes after refreshing the website without changing the original JSON file. However, these changes are only available in the same browser. 

Zustand is used to manage global state, including recipes, favourites and authentication. Local state is used for features such as search filters, form inputs and confirmation dialogs.

The favourites store save recipe IDs in localStorage so users can access their selected recipes after refreshing the page.

If the application fails to load recipe data, user can retry. If saved recipe data becomes corrupted, users are given the option to restore the original collection after confirming their decision. 

## Routes

React Router is used to allow users to navigate between different pages without reloading the entire website.

| Route | Explanation |
|---|---|
| `/#/` | Homepage |
| `/#/recipes` | Filtered, paginated list |
| `/#/favourites` | Selected favourite recipes |
| `/#/recipes/:id` | Dynamic recipe details |
| `/#/login` | Demo login |
| `/#/dashboard` | Protected collection |
| `/#/recipes/new` | Protected create form |
| `/#/recipes/:id/edit` | Protected edit form |
| any other path | Not-found page |

The dashboard and recipe managemnt routes are protected, meaning users must log in before accessing them.

HashRouter is used to ensure that navigation works correctly when the application is deployed to GitHub pages. a relative base path is also configured in vite so that files and pages laods correctly. 

## Authentication and Security

RecipeHub uses a simulated login system with demo credentials. Once a user successfully logs in, a temporary token is generated and stored in memory using Zustand.

Protected routes prevent users from accessing the recipe management pages without logging in. The session expires after 30 minutes and is cleared when the user logs out or refreshes the page.

As the application does not have a backend, this authentication system is only intended for demonstration purposes. Storing the token in memory prevents it from remaining in localStorage, although this does not completely protect the application against security threats such as XSS.

If RecipeHub were developed further, server-side authentication and a database could be introduced to provide better security and support real user accounts.

## Forms and Validation

The application uses controlled React forms to manage user inputs when adding or editing recipes.

The following validation rules are included:

- Recipe names must contain between 3 and 70 characters.
- Users must select a valid recipe category.
- Descriptions must contain between 15 and 280 characters.
- Cooking time must be between 1 and 600 minutes.
- The number of servings must be between 1 and 30.
- At least two ingredients must be entered.
- At least two cooking instructions must be provided.
- Duplicate recipe names are not allowed.

The application displays error messages when information is entered incorrectly. The save button remains disabled until all required fields are valid. When editing a recipe, users can keep its original name without triggering the duplicate-name error.

## Responsive Design and Accessibility

RecipeHub is designed to work on both desktop and mobile devices. CSS Grid, Flexbox and media queries are used to adjust the layout depending on the screen size.

Breakpoints of 900px and 600px allow recipe cards, navigation and other page elements to adapt to smaller screens.

The application also includes several accessibility features:

- Alternative text for recipe images.
- Labels for form inputs.
- Visible keyboard focus indicators.
- A skip-to-content link.
- Semantic HTML elements.
- Accessible error messages using ARIA attributes.
- Confirmation dialogs when deleting recipes.
- Support for reduced-motion preferences.

These features help make the website easier to navigate and use.

## Testing

I tested RecipeHub using Vitest and React Testing Library to check that the application's main features function correctly.

After completing the latest updates, I ran the automated tests in the VS Code terminal. All 36 tests passed across 9 test files. I also successfully ran the production build.

| Test file | Tests | Purpose |
|---|---:|---|
| validation.test.ts | 3 | Form validation |
| components.test.tsx | 6 | Components, forms and authentication |
| service.test.ts | 5 | Data retrieval and CRUD operations |
| recipePhotos.test.tsx | 3 | Recipe images and alternative text |
| favouritesButton.test.tsx | 3 | Favourite button functionality |
| favouritesPage.test.tsx | 3 | Favourites page functionality |
| favouritesPersistence.test.ts | 4 | Saving and loading favourites |
| duplicateRecipe.test.tsx | 4 | Duplicate recipe validation |
| recoveryAccessibility.test.tsx | 5 | Error recovery and accessibility |
| **Total** | **36** | **All passed** |

The following commands are used to check the application:

    npm test
    npm run build

Testing helped me identify technical issues and verify that updates did not affect existing functionality.

## Screenshots

I captured the following screenshots of RecipeHub at desktop and mobile screen widths of approximately 1280px and 375px to demonstrate the website's design and responsiveness.

The recipe and homepage food images were generated using ChatGPT's image generation tool.

Additional accessibility and functionality testing is documented in the coursework evidence document.

### Home — 1280px

![RecipeHub home with the responsive food hero and featured recipe cards](docs/screenshots/current-home-desktop.png)

### Recipe list — 1280px

![Recipe list with search, category and sort controls](docs/screenshots/current-recipes-desktop.png)

### Favourites — 1280px

![Dedicated favourites page with a selected recipe](docs/screenshots/current-favourites-desktop.png)

### Recipe details — 1280px

![Dynamic recipe details, ingredients, method and favourite action](docs/screenshots/current-details-desktop.png)

### Homepage — Mobile (375px)

![Mobile homepage](docs/screenshots/current-home-mobile.png)

### Recipe List — Mobile (375px)

![Mobile recipe list](docs/screenshots/current-recipes-mobile.png)

The local draft audits documented in [docs/LOCAL_VERIFICATION.md](docs/LOCAL_VERIFICATION.md).
Final accesssibility results are recorded seperately in the coursework evidence document.

## GitHub Pages deployment

I deployed RecipeHub using GitHub Pages and GitHub Actions. The workflow uses Node.js 22 to install dependencies, run automated tests, build the application using Vite and deploy the generated dist folder.

During the initial deployment, i encountered an error because GitHub Pages had not been enabled. i resolved this by selecting GitHub Actions as the publishing source in the repository settings. 

Whenever changes are pushed to the main branch, the workflow automatically builds, tests and redeploys the application. This helps ensure that the published website stays up to date with the latest changes.

## Limitations and future improvements

- Authentication is deliberately simulated, with no real accounts or backend security.
- Recipes and favourites are stored per browser rather than shared between devices.
- Recipe data is fetched from a JSON file; there is no live server API for writing.
- Original recipe images are illustrative AI-generated photos; newly added recipes use the category artwork.
- Initial loading requires access to the original JSON. Fully offline operation, real server-side authentication and database persistence are possible future extensions.

## Reflection 

I chose to develop RecipeHub because of my passion for food and cooking. i wanted to create a website where users could easily discover recipes, save their favourites and manage their own recipe collections. Choosing a topic that i am personally interested in made the coursework more engaging and enjoyable.  

One of the main challenges I faced was setting up the development environment and deploying the application to GitHub Pages. I initially experienced difficulties with npm, automated tests and GitHub authentication. I worked through these issues by checking error messages, correcting configurations and running tests again. This helped me understand the importance of troubleshooting and testing throughout software development.  

Throughout this coursework, I have practised working with code and developed a better understanding of client-side development. I found practical learning more effective than simply reading of lecture PowerPoints. Applying concepts to an actual project helped me understand how different technologies work together and made the information easier to remember.

Chatgpt was used to assist with resolving technical errors, reassuirng the code written was correct and creating images. 

The application stores its simulted authentication token in memory using Zustand rather than localStorage. This prevents the token from remaining in the browser after a page refresh. However, I undertsand that client-side authentication does not provide the same security as a real backend authentication system. 

If I had more time, i would improve overall professionalism of the website by refining its design, introducing additional features and conducting more usability testing. I would also organise my development into smaller, more frequent commits thoughout the project to improve version control and document my progress more effectively. 

Overall, this coursework has helped me develop my technical understanding, problem-solving skills and confidence in working with web development technologies.

## AI use declaration

I used chatGPt to support the development of RecipeHub, including resolving technical errors and generating recipe images. 

I reviewed and applied the updates and tested the functionality. 

I take full responsibility for understanding and explaining the final implementation.
