"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { useReducedMotion } from "framer-motion";
import {
  FOREHAND_VIEWBOX,
  ForehandFigure,
} from "@/components/projects/forehand-figure";
import { Stagger, StaggerItem } from "@/components/ui/motion-wrapper";
import { CONTACT, FINISH, elbowAngle, poseAt } from "@/lib/forehand";
import { round, toPoints, type Point } from "@/lib/svg";

/**
 * The four About cards. Each has a small scene, drawn purely from `p`: how far
 * through the scene we are, from 0 to 1.
 *
 * A scene plays once, in under five seconds, when its card scrolls into view,
 * and again on hover. Nothing loops: motion that runs past five seconds needs
 * a pause control (WCAG 2.2.2), and four endless loops would compete with the
 * text. At p = 1 every scene is a complete still picture, which is what the
 * server renders and what visitors who prefer reduced motion see.
 */
type Scene = ComponentType<{ p: number }>;

const clamp = (n: number) => Math.min(Math.max(n, 0), 1);
/** Progress through the part of the scene between `from` and `to`. */
const span = (p: number, from: number, to: number) =>
  clamp((p - from) / (to - from));
const smooth = (n: number) => n * n * (3 - 2 * n);

const distances = (points: readonly Point[]) =>
  points
    .slice(1)
    .map(([x, y], i) => Math.hypot(x - points[i][0], y - points[i][1]));

/** The point a given distance along a polyline. */
function along(points: readonly Point[], distance: number): Point {
  let left = Math.max(distance, 0);
  for (const [i, length] of distances(points).entries()) {
    if (left <= length) {
      const [x0, y0] = points[i];
      const [x1, y1] = points[i + 1];
      const f = left / length;
      return [x0 + (x1 - x0) * f, y0 + (y1 - y0) * f];
    }
    left -= length;
  }
  return points[points.length - 1];
}

const total = (points: readonly Point[]) =>
  distances(points).reduce((sum, length) => sum + length, 0);

// ---------------------------------------------------------------------------
// AI Infrastructure: one node goes unhealthy, is found, and recovers
// ---------------------------------------------------------------------------

const SWITCHES: readonly Point[] = [
  [84, 20],
  [196, 20],
];
const NODES: readonly Point[] = [68, 110].flatMap((y) =>
  [47, 109, 171, 233].map((x): Point => [x, y])
);
const FAULTY = 6;

/** From a switch to a top-row node, then down to the node below if needed. */
const route = (from: number, node: number): Point[] => [
  SWITCHES[from],
  NODES[node % 4],
  ...(node > 3 ? [NODES[node]] : []),
];
const PACKETS = [
  { path: route(0, 1), from: 0.04, to: 0.2 },
  { path: route(1, 7), from: 0.1, to: 0.32 },
  { path: route(0, 4), from: 0.3, to: 0.52 },
  { path: route(1, FAULTY), from: 0.52, to: 0.7 },
  { path: route(0, 5), from: 0.74, to: 0.94 },
];

function ClusterScene({ p }: { p: number }) {
  const fault = span(p, 0.28, 0.33) * (1 - span(p, 0.7, 0.76));
  const ping = (span(p, 0.28, 0.7) * 2) % 1;
  const healed = span(p, 0.72, 0.9);
  const active = span(p, 0, 0.1) * (1 - span(p, 0.9, 1));
  const [faultX, faultY] = NODES[FAULTY];

  return (
    <>
      <g stroke="var(--muted-foreground)" strokeOpacity="0.35">
        {NODES.slice(0, 4).map(([x, y], i) => (
          <g key={x}>
            {SWITCHES.map(([sx, sy]) => (
              <line key={sx} x1={sx} y1={sy} x2={x} y2={y} />
            ))}
            <line x1={x} y1={y} x2={x} y2={NODES[i + 4][1]} />
          </g>
        ))}
      </g>

      {PACKETS.filter(({ from, to }) => p > from && p < to).map(
        ({ path, from, to }) => {
          const [x, y] = along(path, smooth(span(p, from, to)) * total(path));
          return (
            <circle
              key={from}
              cx={round(x)}
              cy={round(y)}
              r="2.6"
              fill="var(--accent)"
            />
          );
        }
      )}

      {SWITCHES.map(([x, y]) => (
        <g key={x}>
          <rect
            x={x - 26}
            y={y - 7}
            width="52"
            height="14"
            rx="3"
            fill="var(--card)"
            stroke="var(--accent)"
            strokeOpacity="0.7"
          />
          {[-15, -5, 5, 15].map((dx) => (
            <rect
              key={dx}
              x={x + dx - 2.5}
              y={y - 2}
              width="5"
              height="4"
              rx="1"
              fill="var(--accent)"
              fillOpacity="0.55"
            />
          ))}
        </g>
      ))}

      {NODES.map(([x, y], i) => (
        <g key={i}>
          <rect
            x={x - 22}
            y={y - 13}
            width="44"
            height="26"
            rx="4"
            fill="var(--card)"
            stroke="var(--muted-foreground)"
            strokeOpacity="0.45"
          />
          <rect
            x={x - 7}
            y={y - 7.5}
            width="22"
            height="3"
            rx="1.5"
            fill="var(--muted-foreground)"
            fillOpacity="0.35"
          />
          {[0, 9, 18, 27].map((dx) => (
            <rect
              key={dx}
              x={x - 16.5 + dx}
              y={y + 1}
              width="6"
              height="6"
              rx="1"
              fill="var(--muted-foreground)"
              fillOpacity="0.3"
            />
          ))}
          <circle
            cx={x - 14}
            cy={y - 6}
            r="3"
            opacity={round(
              1 - 0.6 * active * Math.sin(Math.PI * (p * 3 + i * 0.17)) ** 2
            )}
            className="fill-emerald-500"
          />
        </g>
      ))}

      {/* The "!" means the fault is not signalled by colour alone. */}
      {fault > 0 && (
        <g opacity={fault}>
          <rect
            x={faultX - 22}
            y={faultY - 13}
            width="44"
            height="26"
            rx="4"
            fill="none"
            strokeWidth="1.6"
            className="stroke-amber-500"
          />
          <circle
            cx={faultX - 14}
            cy={faultY - 6}
            r={3 + 11 * ping}
            fill="none"
            strokeWidth="1.4"
            opacity={1 - ping}
            className="stroke-amber-500"
          />
          <circle
            cx={faultX - 14}
            cy={faultY - 6}
            r="4.6"
            className="fill-amber-500"
          />
          <text
            x={faultX - 14}
            y={faultY - 3.2}
            textAnchor="middle"
            fontSize="8"
            fontWeight="700"
            fill="var(--background)"
          >
            !
          </text>
        </g>
      )}
      {healed > 0 && healed < 1 && (
        <circle
          cx={faultX - 14}
          cy={faultY - 6}
          r={3 + 13 * healed}
          fill="none"
          strokeWidth="1.4"
          opacity={1 - healed}
          className="stroke-emerald-500"
        />
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// Software Engineering: one request travelling through a system and back
// ---------------------------------------------------------------------------

const BOX = { w: 58, h: 30 };
const BOXES: readonly { label: string; at: Point }[] = [
  { label: "App", at: [44, 40] },
  { label: "API", at: [140, 40] },
  { label: "Queue", at: [236, 40] },
  { label: "Worker", at: [236, 102] },
  { label: "DB", at: [140, 102] },
  { label: "Storage", at: [44, 102] },
];
const [APP, API, QUEUE, WORKER, DB, STORAGE] = BOXES.map((_, i) => i);

const LINKS = [
  [APP, API],
  [API, QUEUE],
  [QUEUE, WORKER],
  [WORKER, DB],
  [DB, API],
  [APP, STORAGE],
];
const TRIP = [APP, API, QUEUE, WORKER, DB, API, APP];
const TRIP_PATH = TRIP.map((box) => BOXES[box].at);
const TRIP_LENGTH = total(TRIP_PATH);
/** How far along the trip each stop is. */
const STOPS = TRIP.map((box, i) => ({
  box,
  at: total(TRIP_PATH.slice(0, i + 1)),
}));
const UPLOAD_PATH = [BOXES[APP].at, BOXES[STORAGE].at];

/** A straight line between the facing edges of two boxes, with an arrowhead. */
function arrow(from: number, to: number): Point[][] {
  const [x0, y0] = BOXES[from].at;
  const [x1, y1] = BOXES[to].at;
  const dx = Math.sign(x1 - x0);
  const dy = Math.sign(y1 - y0);
  const tip: Point = [x1 - (dx * BOX.w) / 2, y1 - (dy * BOX.h) / 2];
  return [
    [[x0 + (dx * BOX.w) / 2, y0 + (dy * BOX.h) / 2], tip],
    [
      [tip[0] - dx * 5 - dy * 3.5, tip[1] - dy * 5 - dx * 3.5],
      tip,
      [tip[0] - dx * 5 + dy * 3.5, tip[1] - dy * 5 + dx * 3.5],
    ],
  ];
}
const ARROWS = LINKS.flatMap(([from, to]) => arrow(from, to)).map(toPoints);

function SystemScene({ p }: { p: number }) {
  const travelled = span(p, 0.06, 0.92) * TRIP_LENGTH;
  const moving = p > 0.06 && p < 0.92;
  // The app also sends a file to storage as the request leaves.
  const upload = span(p, 0.06, 0.24);

  const glow = (box: number) => {
    const visits = STOPS.filter((stop) => stop.box === box).map(({ at }) => {
      const past = travelled - at;
      return clamp(past < 0 ? 1 + past / 22 : 1 - past / 80);
    });
    if (box === STORAGE) {
      visits.push(span(p, 0.21, 0.24) * (1 - span(p, 0.26, 0.4)));
    }
    return Math.max(...visits) * span(p, 0.03, 0.06) * (1 - span(p, 0.92, 1));
  };

  return (
    <>
      <g
        fill="none"
        stroke="var(--muted-foreground)"
        strokeOpacity="0.6"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {ARROWS.map((points) => (
          <polyline key={points} points={points} />
        ))}
      </g>

      {moving && (
        <polyline
          points={toPoints(
            [0, 5, 10, 15, 20, 25].map((back) =>
              along(TRIP_PATH, travelled - back)
            )
          )}
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.55"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {[
        moving && along(TRIP_PATH, travelled),
        upload > 0 &&
          upload < 1 &&
          along(UPLOAD_PATH, smooth(upload) * total(UPLOAD_PATH)),
      ].map(
        (dot, i) =>
          dot && (
            <circle
              key={i}
              cx={round(dot[0])}
              cy={round(dot[1])}
              r="3.4"
              fill="var(--accent)"
            />
          )
      )}

      {BOXES.map(({ label, at: [x, y] }, i) => {
        const box = {
          x: x - BOX.w / 2,
          y: y - BOX.h / 2,
          width: BOX.w,
          height: BOX.h,
          rx: 5,
        };
        return (
          <g key={label}>
            <rect
              {...box}
              fill="var(--card)"
              stroke="var(--muted-foreground)"
              strokeOpacity="0.45"
            />
            <rect
              {...box}
              fill="var(--accent)"
              fillOpacity="0.14"
              stroke="var(--accent)"
              strokeWidth="1.6"
              opacity={glow(i)}
            />
            <text
              x={x}
              y={y + 3.8}
              textAnchor="middle"
              fontSize="11"
              fill="var(--foreground)"
              className="font-mono"
            >
              {label}
            </text>
          </g>
        );
      })}
    </>
  );
}

// ---------------------------------------------------------------------------
// StrokeVision: a forehand with its joints and swing path tracked
// ---------------------------------------------------------------------------

const CONTACT_POSE = poseAt(CONTACT);
/** How far the swing creeps on while it is held at contact. */
const HOLD = 0.015;

function ForehandScene({ p }: { p: number }) {
  // Swing to contact, hold there long enough to read the angle, then finish.
  const t =
    CONTACT * span(p, 0.08, 0.5) ** 1.15 +
    HOLD * span(p, 0.5, 0.7) +
    (FINISH - CONTACT - HOLD) * smooth(span(p, 0.7, 0.92));
  const incoming = span(p, 0.3, 0.5);
  const leaving = span(p, 0.7, 0.84);
  const angle = span(p, 0.5, 0.54) * (1 - span(p, 0.7, 0.75));
  const [hitX, hitY] = CONTACT_POSE.racket;

  return (
    <>
      {incoming > 0 && leaving < 1 && (
        <circle
          cx={round(hitX + 8 + 130 * (1 - incoming) + 130 * leaving)}
          cy={round(hitY - 14 * (1 - incoming) - 46 * leaving)}
          r="7"
          opacity={1 - leaving}
          className="fill-lime-500 dark:fill-lime-400"
        />
      )}
      <ForehandFigure t={t} />
      {t >= CONTACT && (
        <text
          x={round(hitX + 18)}
          y={round(hitY + 36)}
          fontSize="24"
          fill="var(--muted-foreground)"
          className="font-mono"
        >
          contact
        </text>
      )}
      {angle > 0 && (
        <text
          x={round(CONTACT_POSE.rightElbow[0] + 34)}
          y={round(CONTACT_POSE.rightElbow[1] + 48)}
          textAnchor="middle"
          fontSize="26"
          fontWeight="600"
          opacity={angle}
          className="fill-emerald-700 font-mono dark:fill-emerald-400"
        >
          {elbowAngle(CONTACT_POSE)}°
        </text>
      )}
    </>
  );
}

// ---------------------------------------------------------------------------
// D1 Athlete: a cross-court ball landing in the corner
// ---------------------------------------------------------------------------

/** Bézier control points: struck near the right sideline, lands deep left. */
const FLIGHT: readonly Point[] = [
  [207, 108],
  [198, 26],
  [136, -8],
  [113, 45],
];
const LANDING = FLIGHT[3];
/** The ball's shadow runs straight along the ground beneath it. */
const SHADOW_FROM: Point = [209, 122];

function ballAt(f: number): Point {
  const g = 1 - f;
  const weights = [g ** 3, 3 * g * g * f, 3 * g * f * f, f ** 3];
  const axis = (i: 0 | 1) =>
    weights.reduce((sum, weight, k) => sum + weight * FLIGHT[k][i], 0);
  return [axis(0), axis(1)];
}

function CourtScene({ p }: { p: number }) {
  const f = 1 - (1 - span(p, 0.08, 0.66)) ** 1.35;
  const ripple = span(p, 0.66, 0.95);
  const [x, y] = ballAt(f);
  const r = 5 - 1.6 * f;
  const lime = "stroke-lime-600 dark:stroke-lime-400";

  return (
    <>
      <g
        fill="none"
        stroke="var(--foreground)"
        strokeOpacity="0.5"
        strokeWidth="1.3"
        strokeLinejoin="round"
      >
        <polygon
          points="26,130 254,130 188,38 92,38"
          fill="var(--accent)"
          fillOpacity="0.1"
        />
        <line x1="54.5" y1="130" x2="104" y2="38" />
        <line x1="225.5" y1="130" x2="176" y2="38" />
        <line x1="75" y1="92" x2="205" y2="92" />
        <line x1="96.5" y1="52" x2="183.5" y2="52" />
        <line x1="140" y1="92" x2="140" y2="52" />
      </g>
      <ellipse
        cx={round(SHADOW_FROM[0] + (LANDING[0] - SHADOW_FROM[0]) * f)}
        cy={round(SHADOW_FROM[1] + (LANDING[1] - SHADOW_FROM[1]) * f)}
        rx={round(r)}
        ry={round(r * 0.4)}
        fill="var(--foreground)"
        fillOpacity="0.3"
      />
      <rect
        x="64"
        y="57"
        width="152"
        height="14"
        fill="var(--foreground)"
        fillOpacity="0.1"
      />
      <path
        d="M64 72V56.5H216V72"
        fill="none"
        stroke="var(--foreground)"
        strokeOpacity="0.85"
        strokeWidth="1.8"
      />
      <polyline
        points={toPoints(
          Array.from({ length: 41 }, (_, i) => ballAt((i / 40) * f))
        )}
        fill="none"
        strokeWidth="1.8"
        strokeDasharray="1 4.5"
        strokeLinecap="round"
        className={lime}
      />
      {f === 1 && (
        <ellipse
          cx={LANDING[0]}
          cy={LANDING[1]}
          rx="6.5"
          ry="2.6"
          fill="none"
          strokeWidth="1.2"
          className={lime}
        />
      )}
      {ripple > 0 && ripple < 1 && (
        <ellipse
          cx={LANDING[0]}
          cy={LANDING[1]}
          rx={4 + 15 * ripple}
          ry={1.6 + 6 * ripple}
          fill="none"
          strokeWidth="1.2"
          opacity={1 - ripple}
          className={lime}
        />
      )}
      <circle
        cx={round(x)}
        cy={round(y)}
        r={round(r)}
        className="fill-lime-500 dark:fill-lime-400"
      />
    </>
  );
}

// ---------------------------------------------------------------------------
// Cards
// ---------------------------------------------------------------------------

interface CardSpec {
  title: string;
  detail: string;
  Scene: Scene;
  /** Length of the scene in milliseconds. Keep it under 5000. */
  duration: number;
  viewBox?: string;
}

const CARDS: readonly CardSpec[] = [
  {
    title: "AI Infrastructure",
    detail:
      "Keeping large-scale GPU environments healthy across Linux, Kubernetes, networking, and hardware.",
    Scene: ClusterScene,
    duration: 4800,
  },
  {
    title: "Software Engineering",
    detail:
      "Python, TypeScript, React, and SQL, from the app on screen to the worker behind it.",
    Scene: SystemScene,
    duration: 4600,
  },
  {
    title: "Founder of StrokeVision",
    detail:
      "An AI tennis coach that studies a forehand from phone video and says what to fix.",
    Scene: ForehandScene,
    duration: 4200,
    viewBox: FOREHAND_VIEWBOX,
  },
  {
    title: "Former NCAA D1 Athlete",
    detail:
      "Men's tennis at Portland State University, after multiple USTA junior championship trophies.",
    Scene: CourtScene,
    duration: 3000,
  },
];

function VisualCard({
  title,
  detail,
  Scene,
  duration,
  viewBox = "0 0 280 140",
}: CardSpec) {
  const svgRef = useRef<SVGSVGElement>(null);
  /** True until the scene has played for this visit to the card. */
  const waiting = useRef(true);
  const reduce = useReducedMotion();
  const [p, setP] = useState(1);
  /** Bumped to play the scene from its first frame; 0 means stopped. */
  const [run, setRun] = useState(0);

  useEffect(() => {
    if (!run) return;
    let start = 0;
    let frame = requestAnimationFrame(function tick(now) {
      start ||= now;
      const next = Math.min((now - start) / duration, 1);
      setP(next);
      if (next < 1) frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [run, duration]);

  useEffect(() => {
    if (!svgRef.current || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          // Off screen: wait at the first frame, ready to play on arrival.
          waiting.current = true;
          setRun(0);
          setP(0);
        } else if (entry.intersectionRatio >= 0.6 && waiting.current) {
          waiting.current = false;
          setRun(1);
        }
      },
      { threshold: [0, 0.6] }
    );
    observer.observe(svgRef.current);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <div
      onPointerEnter={() => {
        if (!reduce && p === 1) setRun((n) => n + 1);
      }}
      className="h-full overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-accent/30"
    >
      {/* Decorative: the title and text below carry the same information. */}
      <svg
        ref={svgRef}
        viewBox={viewBox}
        aria-hidden="true"
        className="block aspect-[2/1] w-full border-b border-border bg-muted/40"
      >
        <Scene p={p} />
      </svg>
      <div className="p-5">
        <h3 className="text-base font-semibold text-foreground">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          {detail}
        </p>
      </div>
    </div>
  );
}

export function AboutCards() {
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2">
      {CARDS.map((card) => (
        <StaggerItem key={card.title}>
          <VisualCard {...card} />
        </StaggerItem>
      ))}
    </Stagger>
  );
}
