import { defineConfig } from "vite"
import { devtools } from "@tanstack/devtools-vite"
import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import viteReact from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  // devtools() already pipes the console both ways; with Vite's own forwarding on, messages echo forever.
  server: { forwardConsole: false },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart({
      prerender: {
        enabled: true,
        crawlLinks: true,
        // Files are copied as they are, and a link with a query (/contact?title=…) would write over
        // the plain page, since both go to the same file.
        filter: (page) => !page.path.includes("?") && !/\.[a-z0-9]+$/i.test(page.path.split("#")[0]),
      },
    }),
    viteReact(),
  ],
})

export default config
