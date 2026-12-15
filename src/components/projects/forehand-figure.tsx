import { CONTACT, FINISH, poseAt, type Joint } from "@/lib/forehand";
import { round, toPoints, type Point } from "@/lib/svg";

/** Frames a whole swing, ready position to high finish, at 2:1. */
export const FOREHAND_VIEWBOX = "-16 4 528 264";

const LIMBS: readonly (readonly Joint[])[] = [
  ["neck", "hip"],
  ["neck", "leftElbow", "leftWrist"],
  ["hip", "rightKnee", "rightAnkle"],
  ["hip", "leftKnee", "leftAnkle"],
  ["neck", "rightElbow", "rightWrist"],
];
const TRACKED: readonly Joint[] = [
  "neck",
  "hip",
  "leftElbow",
  "leftWrist",
  "rightKnee",
  "rightAnkle",
  "leftKnee",
  "leftAnkle",
  "rightElbow",
  "rightWrist",
];

const PATH_STEPS = 160;
const SWING_PATH: readonly Point[] = Array.from(
  { length: PATH_STEPS + 1 },
  (_, i) => poseAt((i / PATH_STEPS) * FINISH).racket
);
const CONTACT_POINT = poseAt(CONTACT).racket;

/**
 * The drawn forehand at moment `t` (0 to FINISH), with its joints marked and
 * the racket's path so far. Render inside an <svg viewBox={FOREHAND_VIEWBOX}>.
 */
export function ForehandFigure({ t }: { t: number }) {
  const pose = poseAt(t);
  const { head, racket, rightWrist } = pose;
  const tilt =
    (Math.atan2(racket[1] - rightWrist[1], racket[0] - rightWrist[0]) * 180) /
    Math.PI;
  const travelled = SWING_PATH.filter(
    (_, i) => (i / PATH_STEPS) * FINISH <= t
  );

  return (
    <>
      <line
        x1="120"
        y1="266"
        x2="400"
        y2="266"
        stroke="var(--muted-foreground)"
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <polyline
        points={toPoints([...travelled, racket])}
        fill="none"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-amber-500 dark:stroke-amber-400"
      />
      <g
        fill="none"
        stroke="var(--foreground)"
        strokeOpacity="0.7"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {LIMBS.map((joints) => (
          <polyline
            key={joints.join()}
            points={toPoints(joints.map((joint) => pose[joint]))}
          />
        ))}
      </g>
      <polyline
        points={toPoints([rightWrist, racket])}
        stroke="var(--muted-foreground)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <ellipse
        rx="17"
        ry="12"
        transform={`translate(${toPoints([racket])}) rotate(${round(tilt)})`}
        fill="var(--card)"
        fillOpacity="0.6"
        stroke="var(--foreground)"
        strokeWidth="3.5"
      />
      <circle
        cx={round(head[0])}
        cy={round(head[1])}
        r="14"
        fill="var(--foreground)"
        fillOpacity="0.8"
      />
      {TRACKED.map((joint) => (
        <circle
          key={joint}
          cx={round(pose[joint][0])}
          cy={round(pose[joint][1])}
          r="6"
          className="fill-emerald-500"
        />
      ))}
      {t >= CONTACT && (
        <circle
          cx={round(CONTACT_POINT[0])}
          cy={round(CONTACT_POINT[1])}
          r="8"
          fill="var(--card)"
          strokeWidth="3.5"
          className="stroke-amber-500 dark:stroke-amber-400"
        />
      )}
    </>
  );
}
