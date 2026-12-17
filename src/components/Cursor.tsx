import { useEffect, useRef } from "react";
import { useRouter } from "@tanstack/react-router";

// What counts as clickable or typeable, as in the cursor rules of styles.css.
const CLICKABLE =
  'a[href], button:not(:disabled), [role="button"], label[for], select, summary, [data-cursor="pointer"]';
const TYPING =
  'input:not([type="button"], [type="submit"], [type="checkbox"], [type="radio"]), textarea, [contenteditable=""], [contenteditable="true"]';

/**
 * The cursor: the logo's triangle, drawn on the page so it can turn. It points up and left, and
 * turns to point straight up over anything clickable. Fields keep the text cursor of the system.
 * Only for a mouse or pen. Before this runs, and on touch, the CSS cursors of styles.css show.
 */
const Cursor = () => {
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const cursor = ref.current;
    if (!cursor || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");
    let x = 0;
    let y = 0;
    let frame = 0;

    const show = (target: Element | null) => {
      cursor.dataset.state =
        !target || target.closest(TYPING) ? "hidden" : target.closest(CLICKABLE) ? "pointer" : "default";
    };

    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        cursor.dataset.state = "hidden";
        return;
      }
      x = e.clientX;
      y = e.clientY;
      cursor.style.translate = `${x}px ${y}px`;
      show(e.target as Element);
    };

    // Scrolling or a new page moves the page under a still pointer, so look again at what is under it.
    const look = () => {
      if (frame || cursor.dataset.state === "hidden") return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        show(document.elementFromPoint(x, y));
      });
    };

    const leave = (e: MouseEvent) => {
      if (!e.relatedTarget) cursor.dataset.state = "hidden";
    };
    const press = (e: PointerEvent) => {
      if (e.pointerType !== "touch") cursor.dataset.pressed = "";
    };
    const release = () => delete cursor.dataset.pressed;

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointercancel", release, { passive: true });
    window.addEventListener("scroll", look, { passive: true });
    // While a page change runs, the page can't be hit, so look again once it is over (styles.css).
    let settle = 0;
    const unsubscribe = router.subscribe("onRendered", () => {
      look();
      clearTimeout(settle);
      const running = (document as { activeViewTransition?: ViewTransition | null }).activeViewTransition;
      if (running) void running.finished.then(look);
      else settle = window.setTimeout(look, 600);
    });
    document.addEventListener("mouseout", leave);
    return () => {
      root.classList.remove("has-cursor");
      cancelAnimationFrame(frame);
      clearTimeout(settle);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("scroll", look);
      unsubscribe();
      document.removeEventListener("mouseout", leave);
    };
  }, [router]);

  return (
    <div ref={ref} aria-hidden="true" data-state="hidden" className="site-cursor">
      <svg width="24" height="24" viewBox="0 0 24 24">
        <path
          d="M3 3L17 8.6L8.6 17Z"
          className="fill-foreground stroke-background"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M3 3L17 8.6L8.6 17Z"
          className="fill-foreground stroke-foreground"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export default Cursor;
