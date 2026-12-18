import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^@forma-ui\/react$/,
        replacement: fileURLToPath(new URL('./packages/react/src/index.tsx', import.meta.url)),
      },
    ],
  },
})
