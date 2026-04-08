import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
<<<<<<< HEAD
=======
import { componentTagger } from "lovable-tagger";
>>>>>>> 4a0f992e8a8673029b615cc7359bf5164b0d5661

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
<<<<<<< HEAD
  plugins: [react()],
=======
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
>>>>>>> 4a0f992e8a8673029b615cc7359bf5164b0d5661
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
