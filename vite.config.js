import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // React + Supabase + TanStack Query somam ~600 kB (170 kB comprimidos).
    // Para este projeto isso é aceitável, então ajustamos o limite do aviso.
    chunkSizeWarningLimit: 800,
  },
})
