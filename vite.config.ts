// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { fileURLToPath } from "node:url";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// Node's CJS interop exposes styled-components' default export as a module
// object, so `styled.div` throws during SSR. The ESM build keeps the function.
const styledComponentsEsm = fileURLToPath(
  new URL("./node_modules/styled-components/dist/styled-components.esm.js", import.meta.url),
);

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  // The wrapper would otherwise force the Cloudflare preset and write to dist/,
  // which Vercel does not serve for /contato and the other routes.
  nitro: {
    preset: "vercel",
    output: {
      dir: ".vercel/output",
      serverDir: ".vercel/output/functions/__server.func",
      publicDir: ".vercel/output/static",
    },
  },
  react: {
    babel: {
      plugins: [
        [
          "babel-plugin-styled-components",
          { ssr: true, displayName: true, fileName: false },
        ],
      ],
    },
  },
  vite: {
    ssr: {
      noExternal: ["styled-components"],
    },
    environments: {
      ssr: {
        resolve: {
          alias: {
            "styled-components": styledComponentsEsm,
          },
        },
      },
    },
  },
});
