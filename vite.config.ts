import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Use '/' if your repo is named <username>.github.io
  // Use '/<repo-name>/' if deploying to <username>.github.io/<repo-name>
  base: '/',
})