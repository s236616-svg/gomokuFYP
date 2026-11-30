import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import path from "node:path"
import { fileURLToPath } from "node:url"

// 定義 __dirname (為咗兼容 Vite 嘅 alias)
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Vite config — https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  server: {
    host: "0.0.0.0",
    port: 8443,
    strictPort: true,
  },
  preview: {
    host: "0.0.0.0",
    port: 8443,
  },
})