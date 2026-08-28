import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/outer-wilds-sprint-review/',
  plugins: [react()],
})
