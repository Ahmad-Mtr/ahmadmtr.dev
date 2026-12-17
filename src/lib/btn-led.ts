let started = false;

const button = (e: Event) =>
  e.target instanceof Element ? e.target.closest<HTMLElement>(".btn-cta") : null;

const track = (el: HTMLElement, e: PointerEvent) => {
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
};

export function initBtnLed() {
  if (started) return;
  started = true;
  const timers = new WeakMap<HTMLElement, number>();
  const opts = { passive: true };

  const move = (e: PointerEvent) => {
    const el = button(e);
    if (el) track(el, e);
  };
  document.addEventListener("pointerover", move, opts);
  document.addEventListener("pointermove", move, opts);
  document.addEventListener(
    "pointerdown",
    (e) => {
      const el = button(e);
      if (!el) return;
      track(el, e);
      clearTimeout(timers.get(el));
      el.classList.add("is-lit");
    },
    opts,
  );
  document.addEventListener(
    "pointerup",
    (e) => {
      const el = button(e);
      if (!el) return;
      if (e.pointerType === "mouse") return el.classList.remove("is-lit");
      // A touch: keep it lit a moment after the finger lifts.
      timers.set(el, window.setTimeout(() => el.classList.remove("is-lit"), 900));
    },
    opts,
  );
  document.addEventListener(
    "pointercancel",
    (e) => button(e)?.classList.remove("is-lit"),
    opts,
  );
  // From the keyboard, the light sits in the middle.
  document.addEventListener("focusin", (e) => {
    const el = button(e);
    if (!el) return;
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  });
}
