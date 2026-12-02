import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Port 3001: Langfuse uses 3000, and the API's CORS allowlist and the S3 CORS rule
// both allow http://localhost:3001.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  server: { port: 3001, strictPort: true },
  preview: { port: 3001, strictPort: true },
});
