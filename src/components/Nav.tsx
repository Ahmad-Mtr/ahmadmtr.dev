import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import type { ComponentProps } from "react";
import Logo from "./Logo";
import { LiquidGlass } from "./ui/liquid-glass";

// Contact and Resume are routes of this site, so they load without a full page reload.
const NavLink = ({ href, ...props }: ComponentProps<"a"> & { href: string }) => {
  if (href === "/contact")
    return <Link to="/contact" search={{ title: undefined, message: undefined }} {...props} />;
  if (href === "/resume") return <Link to="/resume" {...props} />;
  return <a href={href} {...props} />;
};

// The logo and the menu button rise in once, on the first page. Each page renders its own nav,
// so without this they would rise in again on every page change.
let introPlayed = false;
const INTRO = { opacity: 0, y: 16, filter: "blur(4px)" };

// --ease-smooth-out and the durations of the motion scale in styles.css, in seconds for motion.
const SMOOTH_OUT = [0.22, 1, 0.36, 1] as const;
const FAST = 0.25;
const QUICK = 0.15;

/** `blur`: whether the page blurs behind the whole header once scrolled by about a screen. */
const Nav = ({ blur = true }: { blur?: boolean }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const [intro] = useState(() => !introPlayed);
  useEffect(() => {
    introPlayed = true;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 0.99);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    // While the menu covers the page, keep the page out of the tab order.
    const main = document.getElementById("main");
    const desktop = window.matchMedia("(min-width: 768px)");
    const close = () => setIsMobileMenuOpen(false);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      menuButton.current?.focus();
    };

    document.body.style.overflow = "hidden";
    main?.setAttribute("inert", "");
    document.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "unset";
      main?.removeAttribute("inert");
      document.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", close);
    };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { href: "/contact", label: "Contact" },
    { href: "https://blog.ahmadmtr.dev", label: "Blog" },
    { href: "/resume", label: "Resume" },
  ];

  return (
    <>
      {/* Named, so it stays put while the pages cross-fade beneath it (styles.css). */}
      <header className="site-header fixed top-0 z-50 py-3 px-4 md:px-8 w-full flex items-center justify-between">
        {/* A layer of its own: a backdrop-filter on the header would hide the page from the glass nav. */}
        {blur && (
          <m.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            initial={false}
            animate={{
              backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
            }}
            transition={{ duration: FAST, ease: SMOOTH_OUT }}
          />
        )}
        <Link to="/">
          <m.span
            initial={intro ? INTRO : false}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 font-semibold text-lg md:text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-temerald-300 inline-flex justify-center gap-x-2"
          >
            <Logo /> AhmadMtr
          </m.span>
        </Link>

        <nav className="relative isolate hidden md:inline-flex h-11 px-7 rounded-lg outline-1 outline-offset-[-0.50px] outline-foreground/10 justify-center items-center gap-6 overflow-hidden text-foreground/60 text-sm font-medium">
          <LiquidGlass
            aria-hidden="true"
            radius={8}
            scale={66}
            aberration={7.5}
            bevelDepth={37}
            frost={1.0}
            tint={0}
            className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-foreground/7 to-background/5"
          />
          {navLinks.map((link) => (
            <div
              key={link.href}
              className="justify-start underline decoration-transparent underline-offset-4 transition-colors duration-(--duration-quick) ease-out hover:text-temerald-300 hover:decoration-current"
            >
              <NavLink href={link.href}>{link.label}</NavLink>
            </div>
          ))}
        </nav>

        <m.button
          ref={menuButton}
          type="button"
          initial={intro ? INTRO : false}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="md:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Menu"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <m.span
            className="w-6 h-0.5 bg-muted-foreground rounded-full"
            animate={{
              rotate: isMobileMenuOpen ? 45 : 0,
              y: isMobileMenuOpen ? 8 : 0,
            }}
            transition={{ duration: FAST, ease: SMOOTH_OUT }}
          />
          <m.span
            className="w-6 h-0.5 bg-muted-foreground rounded-full"
            animate={{ opacity: isMobileMenuOpen ? 0 : 1 }}
            transition={{ duration: FAST, ease: SMOOTH_OUT }}
          />
          <m.span
            className="w-6 h-0.5 bg-muted-foreground rounded-full"
            animate={{
              rotate: isMobileMenuOpen ? -45 : 0,
              y: isMobileMenuOpen ? -8 : 0,
            }}
            transition={{ duration: FAST, ease: SMOOTH_OUT }}
          />
        </m.button>
      </header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: FAST, ease: "easeOut" } }}
              exit={{ opacity: 0, transition: { duration: QUICK, ease: "easeOut" } }}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm md:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <m.nav
              id="mobile-menu"
              // A panel: in over 400ms, out a little quicker.
              initial={{ x: "100%" }}
              animate={{ x: 0, transition: { duration: 0.4, ease: SMOOTH_OUT } }}
              exit={{ x: "100%", transition: { duration: 0.35, ease: SMOOTH_OUT } }}
              className="fixed top-0 right-0 z-45 h-full w-3/4 max-w-sm bg-gradient-to-b from-background to-background/95 backdrop-blur-lg border-l border-foreground/10 md:hidden"
            >
              <div className="flex flex-col pt-24 px-8 gap-6">
                {navLinks.map((link, index) => (
                  <m.div
                    key={link.href}
                    // In one after the other behind the panel; out all at once, with no wait.
                    initial={{ opacity: 0, x: 12, filter: "blur(3px)" }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      filter: "blur(0px)",
                      transition: { duration: 0.5, ease: SMOOTH_OUT, delay: 0.1 + index * 0.04 },
                    }}
                    exit={{ opacity: 0, x: 12, transition: { duration: QUICK, ease: "easeOut" } }}
                  >
                    <NavLink
                      href={link.href}
                      className="text-xl font-medium text-foreground/80 hover:text-temerald-300 transition-colors duration-(--duration-quick) ease-out"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  </m.div>
                ))}
              </div>
            </m.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Nav;
