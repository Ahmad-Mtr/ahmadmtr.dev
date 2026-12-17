// Modified version of the text reveal component from Magic UI.
// https://magicui.design/docs/components/text-reveal
// Changes: text taller than the window moves up as it's read instead of being cut off, a spring
// shows the words one by one instead of a few per wheel step, and each word is in the page once, so
// copying it and screen readers don't get it twice.
import { useEffect, useRef } from "react"
import { useMotionValue, useScroll, useSpring, useTransform } from "motion/react"
import * as m from "motion/react-m"
import type { ComponentProps, ReactNode } from "react"
import type { MotionStyle, MotionValue } from "motion/react"

import { cn } from "@/lib/utils"

type TextRevealProps = Omit<ComponentProps<"div">, "children"> & {
  /** Each paragraph as a list of words. A word can be any inline content, such as a link. */
  paragraphs: Array<Array<ReactNode>>
  /** For the text itself. `className` is for the track it's pinned in: a taller track is slower. */
  textClassName?: string
}

// Where the track is in the window when the first word shows, and when the last one does.
const START = 0.75
const END = 1.05

/** `--pin-top` sets how far from the top of the window the text is pinned. */
export function TextReveal({ paragraphs, className, textClassName, ...props }: TextRevealProps) {
  const track = useRef<HTMLDivElement>(null)
  const pinned = useRef<HTMLDivElement>(null)
  const text = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: track,
    offset: [`start ${START}`, `end ${END}`],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 50, damping: 22, restDelta: 0.0005 })

  // How much of the text doesn't fit, and the progress at which it gets pinned. From there on it
  // moves up, so that the end is in view when the last word shows.
  const overflow = useMotionValue(0)
  const pinnedAt = useMotionValue(0)
  const y = useTransform(() => {
    const read = (progress.get() - pinnedAt.get()) / (1 - pinnedAt.get())
    return -overflow.get() * Math.min(1, Math.max(0, read))
  })
  // Softens the edge that the text leaves through.
  const fade = useTransform(y, (value) => `${Math.min(32, -value)}px`)

  useEffect(() => {
    const measure = () => {
      if (!track.current || !pinned.current || !text.current) return
      const top = parseFloat(getComputedStyle(pinned.current).top) || 0
      const distance = track.current.offsetHeight + (START - END) * window.innerHeight
      overflow.set(text.current.offsetHeight - pinned.current.offsetHeight)
      pinnedAt.set(Math.min(0.9, Math.max(0, (START * window.innerHeight - top) / distance)))
    }
    const observer = new ResizeObserver(measure)
    for (const el of [track.current, pinned.current, text.current]) if (el) observer.observe(el)
    return () => observer.disconnect()
  }, [overflow, pinnedAt])

  const count = paragraphs.flat().length
  let index = 0

  return (
    <div
      ref={track}
      className={cn("relative h-[250svh] motion-reduce:h-auto", className)}
      {...props}
    >
      <m.div
        ref={pinned}
        style={{ "--fade": fade } as MotionStyle}
        className="sticky top-(--pin-top,0px) max-h-[calc(100svh-var(--pin-top,0px))] overflow-y-clip mask-[linear-gradient(transparent,#000_var(--fade))] motion-reduce:static motion-reduce:max-h-none motion-reduce:mask-none"
      >
        <m.div ref={text} style={{ y }} className={cn("motion-reduce:transform-none!", textClassName)}>
          {paragraphs.map((words, i) => (
            <p key={i}>
              {words.map((word, j) => {
                const start = index++ / count
                return [
                  j > 0 && " ",
                  <Word key={j} progress={progress} range={[start, start + 1 / count]}>
                    {word}
                  </Word>,
                ]
              })}
            </p>
          ))}
        </m.div>
      </m.div>
    </div>
  )
}

type WordProps = {
  children: ReactNode
  progress: MotionValue<number>
  range: [number, number]
}

function Word({ children, progress, range }: WordProps) {
  const opacity = useTransform(progress, range, [0, 1])
  return (
    <m.span style={{ opacity }} className="focus-within:opacity-100! motion-reduce:opacity-100!">
      {children}
    </m.span>
  )
}
