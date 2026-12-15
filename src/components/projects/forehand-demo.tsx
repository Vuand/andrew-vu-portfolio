"use client";

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import {
  FOREHAND_VIEWBOX,
  ForehandFigure,
} from "@/components/projects/forehand-figure";
import { Button } from "@/components/ui/button";
import { CONTACT, FINISH, elbowAngle, poseAt } from "@/lib/forehand";
import { round } from "@/lib/svg";
import { cn } from "@/lib/utils";

/** `from` is where a phase starts; `at` is the moment its button jumps to. */
const PHASES = [
  { name: "Take-back", from: 0, at: 0.3 },
  { name: "Forward swing", from: 0.36, at: 0.5 },
  { name: "Contact", from: 0.6, at: CONTACT },
  { name: "Follow-through", from: 0.66, at: FINISH },
] as const;

const PLAY_MS = 2600;

/** A forehand the visitor can move through, with its elbow angle read out. */
export function ForehandDemo() {
  const [t, setT] = useState(CONTACT);
  const frame = useRef(0);
  const stop = () => cancelAnimationFrame(frame.current);
  useEffect(() => stop, []);

  const pose = poseAt(t);
  const phase = PHASES.filter(({ from }) => t >= from).at(-1) ?? PHASES[0];
  const angle = elbowAngle(pose);

  const moveTo = (moment: number) => {
    stop();
    setT(moment);
  };
  const play = () => {
    stop();
    let start = 0;
    frame.current = requestAnimationFrame(function tick(now) {
      start ||= now;
      const progress = Math.min((now - start) / PLAY_MS, 1);
      setT(FINISH * progress);
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    });
  };

  return (
    <figure className="overflow-hidden rounded-xl border border-border bg-card">
      <div className="relative border-b border-border bg-muted/40">
        <svg
          viewBox={FOREHAND_VIEWBOX}
          role="img"
          aria-label={`Drawn tennis player, ${phase.name.toLowerCase()}`}
          className="block aspect-[2/1] w-full"
        >
          <ForehandFigure t={t} />
          {/* Ties the number to the joint it is measured at. */}
          <circle
            cx={round(pose.rightElbow[0])}
            cy={round(pose.rightElbow[1])}
            r="12"
            fill="none"
            stroke={angle === null ? "var(--muted-foreground)" : "var(--accent)"}
            strokeWidth="3"
            strokeDasharray={angle === null ? "5 4" : undefined}
          />
        </svg>
        {/* Beside the player on wide screens. On phones it would cover the
            swing, so it sits below the drawing. */}
        <dl className="grid grid-cols-2 gap-4 border-t border-border px-5 py-3 sm:absolute sm:left-6 sm:top-6 sm:block sm:space-y-2 sm:border-0 sm:p-0">
          <div>
            <dt className="text-xs text-muted-foreground sm:text-sm">Phase</dt>
            <dd className="text-lg font-semibold text-foreground">
              {phase.name}
            </dd>
          </div>
          <div>
            <dt className="text-xs text-muted-foreground sm:text-sm">
              Elbow angle
            </dt>
            <dd
              className={cn(
                "font-mono text-lg font-semibold sm:text-2xl",
                angle === null ? "text-muted-foreground" : "text-accent"
              )}
            >
              {angle === null ? "not clear" : `${angle}°`}
            </dd>
          </div>
        </dl>
      </div>

      <div className="p-5 sm:p-6">
        <input
          type="range"
          min={0}
          max={100}
          value={Math.round((t / FINISH) * 100)}
          onChange={(event) =>
            moveTo((Number(event.target.value) / 100) * FINISH)
          }
          aria-label="Position in the swing"
          aria-valuetext={`${phase.name}, elbow ${
            angle === null ? "not clear from this side" : `at ${angle} degrees`
          }`}
          className="h-11 w-full cursor-pointer accent-accent"
        />
        <div className="mt-2 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
          <Button
            size="sm"
            variant="accent"
            onClick={play}
            className="col-span-2"
          >
            <Play className="h-4 w-4" />
            Play swing
          </Button>
          {PHASES.map((option) => (
            <Button
              key={option.name}
              size="sm"
              variant="secondary"
              aria-current={option === phase ? "step" : undefined}
              onClick={() => moveTo(option.at)}
              className={cn(
                "px-1 sm:px-4",
                option === phase && "border-accent text-accent"
              )}
            >
              {option.name}
            </Button>
          ))}
        </div>
        <figcaption className="mt-4 text-sm leading-relaxed text-muted-foreground">
          Drag through the swing and watch the elbow angle change. While the
          arm crosses the body it can&rsquo;t be read from the side, so it says
          so instead of guessing. This is a drawing that shows the idea, not
          output from the app.
        </figcaption>
      </div>
    </figure>
  );
}
