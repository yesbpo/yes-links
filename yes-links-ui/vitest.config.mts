import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/tests/setup.ts'],
    globals: true,
    include: ['src/**/*.test.{ts,tsx}'],
    testTimeout: 60000,
    pool: 'forks',
    forks: {
      execArgv: ['--experimental-vm-modules'],
    },
    server: {
      deps: {
        // Inline @yes/ui so Vite aliases apply when resolving its imports
        inline: ['@yesbpo/ui'],
      },
    },
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      thresholds: {
        lines: 90,
        functions: 90,
        branches: 90,
        statements: 90,
      },
    },
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // react-map-gl/maplibre has no ESM exports field; resolve to the ESM file directly
      'react-map-gl/maplibre': path.resolve(
        __dirname,
        'node_modules/.pnpm/react-map-gl@7.1.9_mapbox-gl@3.24.0_maplibre-gl@4.7.1_react-dom@19.0.0_react@19.0.0__react@19.0.0/node_modules/react-map-gl/dist/esm/exports-maplibre.js'
      ),
    },
  },
})
