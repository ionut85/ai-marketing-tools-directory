import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { readFileSync } from "fs";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

// Blog drafts are built into Vercel preview deployments (and local builds that set
// BLOG_INCLUDE_DRAFTS=true) so the template can be reviewed; production leaves them out.
const includeBlogDrafts =
  process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development" || process.env.BLOG_INCLUDE_DRAFTS === "true";

export default defineConfig({
  define: {
    __BLOG_INCLUDE_DRAFTS__: JSON.stringify(includeBlogDrafts),
  },
  plugins: [
    {
      // Keep draft blog posts out of the production JavaScript bundle: on builds
      // without drafts, a draft's markdown is replaced by an empty draft stub.
      name: "ami-strip-blog-drafts",
      enforce: "pre",
      transform(_code, id) {
        if (includeBlogDrafts || !/\/data\/content\/blog\/[^/?]+\.md(\?|$)/.test(id)) return null;
        // `?raw` imports arrive here already wrapped as `export default "..."`,
        // so read the markdown file itself.
        const raw = readFileSync(id.split("?")[0], "utf-8");
        const fm = /^---\r?\n([\s\S]*?)\r?\n---/.exec(raw);
        if (fm && /^draft:\s*["']?true["']?\s*$/m.test(fm[1])) {
          return { code: 'export default "---\\ndraft: true\\n---\\n"', map: null };
        }
        return null;
      },
    },
    react(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
          await import("@replit/vite-plugin-dev-banner").then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
