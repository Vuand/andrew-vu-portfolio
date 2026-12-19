"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * The photos are shown as a fanned stack: the current one in front, the
 * others peeking out from behind it on alternating sides. Swiping, the dots,
 * the arrow keys, clicking a peeking photo and the timer all cycle the stack.
 *
 * All three photos are 1200×1482, the original hero's size, so they share one
 * aspect ratio and fill the frame identically. The first photo is the LCP
 * element and is server-rendered in place, so the hero still paints before
 * any JavaScript runs.
 */
const SLIDES = [
  {
    src: "/HeroTennis3.jpg",
    alt: "Andrew Vu in a linen suit leaning on the net of a clay tennis court",
  },
  {
    // HeadShot5.jpg extended downward (Higgsfield inpaint, original pixels kept).
    src: "/HeroNYC2.jpg",
    alt: "Andrew Vu walking through New York's Financial District",
  },
  {
    src: "/HeroCampus.jpg",
    alt: "Andrew Vu in a navy pinstripe jacket on sunny campus steps",
  },
] as const;

const INTERVAL_MS = 3000;
/** A drag past this fraction of the frame's width changes the slide. */
const SWIPE_FRACTION = 0.18;
/** Pixels moved before deciding whether a gesture is a swipe or a scroll. */
const AXIS_LOCK_PX = 8;

/**
 * Where each card sits by its depth in the stack (0 = front). Offsets are a
 * percentage of the card's own width, so the fan scales with the frame.
 */
const STACK = [
  { x: 0, rotate: 0, scale: 1, z: 30, dim: 0 },
  { x: 11, rotate: 5, scale: 0.94, z: 20, dim: 0.25 },
  { x: -11, rotate: -5, scale: 0.94, z: 10, dim: 0.25 },
] as const;

type Gesture = {
  id: number;
  x: number;
  y: number;
  axis: "x" | "y" | null;
};

export function HeroCarousel({ className }: { className?: string }) {
  const count = SLIDES.length;
  const [index, setIndex] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);

  const goTo = useCallback(
    (i: number) => setIndex(((i % count) + count) % count),
    [count],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Keyed on `index`, so any manual change restarts the full interval.
  const paused = hovered || focused || dragging || reducedMotion;
  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => goTo(index + 1), INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [index, paused, goTo]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY, axis: null };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (g.axis === null) {
      if (Math.abs(dx) < AXIS_LOCK_PX && Math.abs(dy) < AXIS_LOCK_PX) return;
      g.axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (g.axis === "x") {
        setDragging(true);
        frame.current?.setPointerCapture(e.pointerId);
      }
    }
    if (g.axis === "x") setDragX(dx);
  };

  const endGesture = (e: React.PointerEvent) => {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    if (g.axis === "x") {
      const width = frame.current?.clientWidth ?? 1;
      const dx = e.clientX - g.x;
      if (dx <= -width * SWIPE_FRACTION) goTo(index + 1);
      else if (dx >= width * SWIPE_FRACTION) goTo(index - 1);
    }
    gesture.current = null;
    setDragging(false);
    setDragX(0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    }
  };

  return (
    <div
      // Room on both sides for the cards fanned out behind the front one.
      className={cn("relative px-9 py-3 lg:px-11", className)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos of Andrew Vu"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
    >
      <div
        ref={frame}
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endGesture}
        onPointerCancel={endGesture}
        // pan-y: the browser keeps vertical page scrolling, we get horizontal swipes.
        className={cn(
          "relative h-[340px] w-[260px] touch-pan-y select-none rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background lg:h-[420px] lg:w-[340px]",
          dragging ? "cursor-grabbing" : "cursor-grab",
        )}
      >
        <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-accent/20 to-purple-500/20 blur-sm" />

        {SLIDES.map((slide, i) => {
          const depth = (i - index + count) % count;
          const pos = STACK[depth];
          const front = depth === 0;
          // The front card follows the finger and tilts slightly with it.
          const dragTilt = front ? dragX / 25 : 0;
          return (
            <div
              key={slide.src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!front}
              onClick={front ? undefined : () => goTo(i)}
              className={cn(
                "absolute inset-0 overflow-hidden rounded-2xl border-2 border-border bg-muted shadow-2xl",
                !dragging &&
                  "transition-[transform,filter] duration-500 ease-out motion-reduce:transition-none",
                !front && "cursor-pointer",
              )}
              style={{
                zIndex: pos.z,
                transform: `translateX(calc(${pos.x}% + ${front ? dragX : 0}px)) rotate(${pos.rotate + dragTilt}deg) scale(${pos.scale})`,
                filter: pos.dim ? `brightness(${1 - pos.dim})` : undefined,
              }}
            >
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="(max-width: 1023px) 260px, 340px"
                className="pointer-events-none object-cover"
                draggable={false}
                {...(i === 0
                  ? { priority: true }
                  : // Hidden behind the front photo, but it must be ready the
                    // moment it comes forward. Fetch early, at low priority.
                    { loading: "eager" as const, fetchPriority: "low" as const })}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show photo ${i + 1} of ${count}`}
            aria-current={i === index}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              i === index
                ? "w-6 bg-accent"
                : "w-2 bg-muted-foreground/40 hover:bg-muted-foreground/70",
            )}
          />
        ))}
      </div>
    </div>
  );
}
