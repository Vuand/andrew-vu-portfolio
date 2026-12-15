import type { Point } from "@/lib/svg";

/**
 * A drawn forehand: joint positions at seven moments of one swing, smoothed
 * into continuous motion.
 *
 * Placed by hand for illustration. It is not StrokeVision output and was not
 * traced from a real clip, so it says nothing about how the app works.
 */
const JOINTS = [
  "head",
  "neck",
  "hip",
  "rightElbow",
  "rightWrist",
  "racket",
  "leftElbow",
  "leftWrist",
  "rightKnee",
  "rightAnkle",
  "leftKnee",
  "leftAnkle",
] as const;

export type Joint = (typeof JOINTS)[number];
export type Pose = Record<Joint, Point>;

/** Moment of the swing (0–1), then x, y for each joint in JOINTS order. */
const FRAMES: readonly (readonly [time: number, xy: readonly number[]])[] = [
  [0, [250, 84, 252, 106, 248, 166, 274, 136, 298, 124, 326, 98, 276, 132, 300, 122, 264, 212, 244, 260, 282, 208, 292, 260]],
  [0.3, [238, 86, 236, 108, 234, 168, 198, 120, 168, 98, 148, 60, 268, 118, 298, 110, 238, 214, 206, 260, 276, 206, 296, 260]],
  [0.5, [246, 88, 244, 110, 246, 170, 212, 148, 184, 168, 146, 182, 272, 126, 296, 126, 250, 216, 214, 260, 284, 208, 298, 260]],
  [0.62, [262, 84, 262, 106, 264, 166, 296, 136, 330, 140, 368, 130, 244, 134, 262, 118, 262, 212, 228, 256, 294, 208, 300, 260]],
  [0.74, [268, 84, 268, 106, 268, 164, 312, 122, 346, 110, 380, 80, 246, 136, 264, 120, 270, 210, 240, 252, 296, 208, 300, 260]],
  [0.87, [270, 84, 270, 106, 270, 164, 312, 102, 318, 72, 312, 30, 248, 136, 266, 118, 276, 210, 250, 250, 296, 208, 300, 260]],
  [1, [270, 84, 270, 106, 270, 164, 304, 98, 282, 78, 244, 58, 250, 136, 268, 118, 278, 210, 254, 250, 296, 208, 300, 260]],
];

/** The moment the racket meets the ball. */
export const CONTACT = 0.62;
/** A high finish, before the arm wraps across the face and hides itself. */
export const FINISH = 0.88;

/** Slope of one coordinate at a keyframe, taken from its neighbours. */
function slope(frame: number, i: number): number {
  const [t0, before] = FRAMES[Math.max(frame - 1, 0)];
  const [t1, after] = FRAMES[Math.min(frame + 1, FRAMES.length - 1)];
  return (after[i] - before[i]) / (t1 - t0);
}

export function poseAt(time: number): Pose {
  const t = Math.min(Math.max(time, 0), 1);
  const next = Math.max(
    1,
    FRAMES.findIndex(([at]) => at >= t)
  );
  const [t0, from] = FRAMES[next - 1];
  const [t1, to] = FRAMES[next];
  const gap = t1 - t0;
  const u = (t - t0) / gap;
  const u2 = u * u;
  const u3 = u2 * u;

  // Cubic Hermite: passes through every keyframe without a visible corner.
  const at = (i: number) =>
    (2 * u3 - 3 * u2 + 1) * from[i] +
    (u3 - 2 * u2 + u) * gap * slope(next - 1, i) +
    (3 * u2 - 2 * u3) * to[i] +
    (u3 - u2) * gap * slope(next, i);

  return Object.fromEntries(
    JOINTS.map((joint, j) => [joint, [at(j * 2), at(j * 2 + 1)]])
  ) as unknown as Pose;
}

/**
 * Inside angle of the hitting elbow, in whole degrees, or null while the upper
 * arm is in front of the body. From the side it is then pointing at or away
 * from the viewer, and an angle read off the drawing would be nonsense.
 */
export function elbowAngle({
  neck,
  rightElbow,
  rightWrist,
}: Pose): number | null {
  if (Math.abs(rightElbow[0] - neck[0]) < 28) return null;
  const upper = Math.atan2(neck[1] - rightElbow[1], neck[0] - rightElbow[0]);
  const lower = Math.atan2(
    rightWrist[1] - rightElbow[1],
    rightWrist[0] - rightElbow[0]
  );
  const degrees = Math.abs(((upper - lower) * 180) / Math.PI);
  return Math.round(degrees > 180 ? 360 - degrees : degrees);
}
