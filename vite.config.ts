import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import path from "path"

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Maps '@' to the 'src' directory
      '@': path.resolve(__dirname, './src'),
      // Example: Maps '@components' to 'src/components'
      '@components': path.resolve(__dirname, './src/components'),
    },
  },
})