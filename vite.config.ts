import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative assets work both locally and in GitHub Pages repository subpaths.
  base: './',
  test: {
    environment: 'jsdom',
    setupFiles: './src/tests/setup.ts',
    clearMocks: true,
    restoreMocks: true,
  },
})
