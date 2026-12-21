import react from '@vitejs/plugin-react'
// teailwindcss install ;;
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // plugins: [react()],
  base: "/InspireMC/",
  plugins: [react(), tailwindcss()],
})
