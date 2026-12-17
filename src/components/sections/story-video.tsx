"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { FadeIn } from "@/components/ui/motion-wrapper";

/**
 * Plays only when the visitor asks. `preload="none"` keeps the file off the
 * page load, and the sound and fast cuts never start on their own.
 */
export function StoryVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    video.current?.focus({ preventScroll: true });
    // A rejected play() leaves the browser's own controls on screen to retry.
    video.current?.play().catch(() => {});
  };

  return (
    <section className="py-12 md:py-16" aria-labelledby="story-video-title">
      <div className="mx-auto max-w-5xl px-6">
        <FadeIn>
          <h2
            id="story-video-title"
            className="text-center text-4xl font-bold tracking-tight text-foreground md:text-5xl"
          >
            Discipline Redirected
          </h2>
          <p className="mt-4 text-center text-lg text-muted-foreground md:text-xl">
            From Division I tennis to AI infrastructure, in 26 seconds.
          </p>

          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl border border-border bg-black shadow-2xl">
            <video
              ref={video}
              className="h-full w-full"
              src="/discipline-redirected.mp4"
              poster="/discipline-redirected.jpg"
              preload="none"
              controls={started}
              playsInline
              tabIndex={started ? 0 : -1}
              aria-label="Discipline Redirected video"
              aria-describedby="story-video-description"
            />
            {!started && (
              <button
                type="button"
                onClick={play}
                aria-label="Play video with sound, 26 seconds"
                className="group absolute inset-0 flex cursor-pointer items-end justify-center pb-[4%] focus-visible:outline-none"
              >
                <span className="inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-xs font-medium text-white shadow-lg transition-transform sm:gap-2 sm:px-5 sm:py-2.5 sm:text-base group-hover:scale-105 group-focus-visible:ring-4 group-focus-visible:ring-white motion-reduce:transition-none">
                  <Play className="h-3 w-3 fill-current sm:h-4 sm:w-4" aria-hidden="true" />
                  Play video
                </span>
              </button>
            )}
          </div>

          <p id="story-video-description" className="sr-only">
            An animated video that asks &ldquo;Who am I?&rdquo; It moves from a
            tennis court to a terminal, where a GPU server with a dropped
            network link is found, repaired and brought back online. It then
            shows StrokeVision, an AI tennis coaching app, and the words
            discipline, resilience and tenacity. It ends on a line rising
            through college tennis, computer science at Oregon State, AI
            infrastructure engineer and founder of StrokeVision, then the name
            Andrew Vu.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
