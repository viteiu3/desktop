import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import icons from "unplugin-icons/vite";
import path from "node:path";
import pkg from "./package.json" with { type: "json" };
import { contentSecurityPolicyPlugin } from "./vite.csp.ts";

// Renderer-only build for evaluating an official Android port.
// It deliberately does not supply a replacement for the Electron IPC bridge.
export default defineConfig({
  base: "/",
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __LINER_CHANNEL__: JSON.stringify("production"),
  },
  plugins: [
    react(),
    tailwindcss(),
    icons({ compiler: "jsx", jsx: "react" }),
    contentSecurityPolicyPlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
      "next/navigation": path.resolve(
        import.meta.dirname,
        "./src/lib/navigation.tsx",
      ),
      "next/link": path.resolve(
        import.meta.dirname,
        "./src/lib/navigation.tsx",
      ),
      "next/image": path.resolve(
        import.meta.dirname,
        "./src/components/ui/AppImage.tsx",
      ),
    },
  },
  build: {
    outDir: "dist-android",
    emptyOutDir: true,
    chunkSizeWarningLimit: 2048,
  },
});
