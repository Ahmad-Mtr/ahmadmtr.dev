import { HeadContent, Scripts, createRootRoute, useRouter } from "@tanstack/react-router"
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools"
import { TanStackDevtools } from "@tanstack/react-devtools"
import { LazyMotion, MotionConfig, domAnimation } from "motion/react"
import { useEffect } from "react"
import monaSans from "@fontsource-variable/mona-sans/files/mona-sans-latin-wght-normal.woff2?url"
import { initBtnLed } from "@/lib/btn-led"

import appCss from "../styles.css?url"

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AhmadMtr.dev" },
      { name: "description", content: "My personal portfolio website." },
    ],
    links: [
      { rel: "preload", href: monaSans, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico" },
    ],
  }),
  notFoundComponent: () => (
    <main id="main" tabIndex={-1} className="container mx-auto p-4 pt-16">
      <h1>404</h1>
      <p>The requested page could not be found.</p>
    </main>
  ),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  useEffect(() => {
    initBtnLed()
  }, [])

  useEffect(() => {
    const handleNavigate = () => {
      if (!document.startViewTransition) return
      document.startViewTransition()
    }

    return router.subscribe("onBeforeLoad", handleNavigate)
  }, [router])

  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
      </head>
      <body className="antialiased bg-background font-sans">
        <a
          href="#main"
          className="sr-only rounded-md bg-primary text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-60 focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        {/* Components use `m`, so only the animation features in domAnimation are shipped. */}
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </LazyMotion>
        <TanStackDevtools
          config={{ position: "bottom-right" }}
          plugins={[{ name: "Tanstack Router", render: <TanStackRouterDevtoolsPanel /> }]}
        />
        <Scripts />
      </body>
    </html>
  )
}
