import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages serves this project from https://<user>.github.io/Repurpose-kit/
// so the build must be rooted at that sub-path.
export default defineConfig({
  base: '/Repurpose-kit/',
  plugins: [react()],
})
