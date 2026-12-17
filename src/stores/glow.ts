import { create } from "zustand";

/** What the resume's dither glow shows instead of its own glow. */
export type Highlight = {
  /** A picture in public/, such as /work/koun.png. */
  image?: string;
  /** Any CSS color, such as var(--color-geebung-300). */
  color?: string;
};

type GlowState = {
  /** The item being hovered or focused, and what it shows. */
  current: { key: string; highlight: Highlight } | null;
  show: (key: string, highlight: Highlight) => void;
  /** Only hides what `key` showed, so leaving one item after entering the next keeps the next. */
  hide: (key: string) => void;
};

export const useGlowStore = create<GlowState>()((set) => ({
  current: null,
  show: (key, highlight) => set({ current: { key, highlight } }),
  hide: (key) =>
    set((state) => (state.current?.key === key ? { current: null } : state)),
}));
