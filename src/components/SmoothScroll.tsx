import { useRouter } from "@tanstack/react-router";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect } from "react";
import type { ReactNode } from "react";

/** Stops a glide that is still going when the page changes, so the router can set the scroll. */
const ResetOnNavigate = () => {
  const lenis = useLenis();
  const router = useRouter();
  useEffect(() => {
    if (!lenis) return;
    return router.subscribe("onBeforeNavigate", () => lenis.reset());
  }, [lenis, router]);
  return null;
};

/**
 * Smooth scrolling for the whole page, with Lenis. It eases the wheel only: the page still
 * scrolls natively, so sticky elements, scroll-linked animations and the keyboard work as
 * before. People who ask for reduced motion get plain scrolling.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  return (
    <ReactLenis
      root
      options={{
        autoRaf: true,
        lerp: 0.12,
        // Hash links glide to their section, below the fixed nav.
        anchors: { offset: -80 },
        // Text areas and other scrolling boxes scroll themselves.
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
      }}
    >
      <ResetOnNavigate />
      {children}
    </ReactLenis>
  );
}
