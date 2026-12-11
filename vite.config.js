import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import istanbul from 'vite-plugin-istanbul'

// istanbul instrumenta el código en `vite dev` para medir la cobertura de Cypress (no afecta el build).
export default defineConfig({
  plugins: [react(), istanbul({ include: 'src/*', exclude: ['node_modules'], extension: ['.js', '.jsx'], requireEnv: false })],
  server: { port: 5173, strictPort: true },
})