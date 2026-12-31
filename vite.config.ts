import { fileURLToPath } from "node:url"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

// Only Storybook builds with this. The kit itself ships as source files.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // public/ holds the registry JSON, which www.authdog.com serves.
  publicDir: false,
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
})
