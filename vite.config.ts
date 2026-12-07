import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  // GitHub Pages repository deployment. Change this if your repository name differs.
  base: '/Biology-Learning-Platform/',
})
