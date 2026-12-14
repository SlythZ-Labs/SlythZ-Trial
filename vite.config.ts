import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import seoPlugin from "./scripts/seo-plugin";

const REQUIRED_PROD_ENV = [
  "VITE_FIREBASE_API_KEY",
  "VITE_FIREBASE_AUTH_DOMAIN",
  "VITE_FIREBASE_PROJECT_ID",
  "VITE_FIREBASE_APP_ID",
];

// https://vitejs.dev/config/
export default defineConfig(({ command, mode }) => {
  // A production build without Firebase settings "succeeds" but ships a site
  // whose careers page, forms and admin login are all dead. Fail loudly instead.
  if (command === "build" && mode === "production") {
    const env = loadEnv(mode, process.cwd(), "VITE_");
    const missing = REQUIRED_PROD_ENV.filter((k) => !env[k] && !process.env[k]);
    if (missing.length) {
      throw new Error(
        `Missing required environment variable(s): ${missing.join(", ")}.\n` +
          "Set them in .env (local) or as GitHub Actions secrets (CI) before building.",
      );
    }
  }

  return {
    server: {
      host: "::",
      port: 8080,
      hmr: {
        overlay: false,
      },
    },

    plugins: [react(), seoPlugin()],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    build: {
      // Inline assets smaller than 4 kB as base64 (default is 4096)
      assetsInlineLimit: 4096,

      minify: "esbuild",

      // Emit sourcemaps only in dev/staging, not production
      sourcemap: mode !== "production",

      rollupOptions: {
        output: {
          // Split heavy vendor code into its own long-cacheable chunks so the
          // app code can change without re-downloading React/Firebase/etc.
          manualChunks: {
            "vendor-react": ["react", "react-dom", "react-router-dom"],
            "vendor-firebase": ["firebase/app", "firebase/auth", "firebase/firestore", "firebase/analytics"],
            "vendor-motion": ["framer-motion"],
          },

          // Predictable file naming for long-term caching
          chunkFileNames: "assets/js/[name]-[hash].js",
          entryFileNames: "assets/js/[name]-[hash].js",
          assetFileNames: "assets/[ext]/[name]-[hash].[ext]",
        },
      },

      chunkSizeWarningLimit: 600,
    },

    // Dependency pre-bundling hints — speeds up cold dev server start
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-router-dom",
        "lucide-react",
        "clsx",
        "tailwind-merge",
        "class-variance-authority",
      ],
    },
  };
});
