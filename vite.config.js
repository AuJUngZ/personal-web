import path from "path"
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import tailwindcss from '@tailwindcss/vite'

const srcDir = path.resolve(import.meta.dirname, "./src")

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: "preview-blog-shell",
      configurePreviewServer(server) {
        server.middlewares.use((req, _res, next) => {
          const pathname = req.url?.split("?")[0];
          if (/^\/blog(?:\/[^/]+)?\/?$/.test(pathname)) {
            req.url = "/blog-shell.html";
          }
          next();
        });
      },
    },
  ],
  resolve: {
    alias: {
      "@": srcDir,
    },
  },
})
