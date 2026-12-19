# Recipe photo illustrations

The 12 WebP images in public/images/ were generated with ChatGPT's image generation tool for this RecipeHub project. They are AI-generated, realistic illustrations of the existing recipes, not original camera photographs or proof of the actual cooking result. Garnishes and presentation may be illustrative. No external photo files or hotlinked URLs are used.

The images use the existing recipe IDs as filenames. RecipeCard.tsx uses Vite's BASE_URL to resolve them locally and on GitHub Pages. The component provides alternative text and preserves the category artwork for recipes without an image or if an image cannot load. Three additional component tests cover the photo behaviour.

Update the README's AI use declaration to acknowledge the generated images and assisted component code. The twelve recipe records, ingredients and instructions remain unchanged.
