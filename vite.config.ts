import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // base './' supaya website tetap jalan di GitHub Pages (alamat /nama-repo/)
  base: './',
  plugins: [react()],
})
