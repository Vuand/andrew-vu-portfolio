import type { ReactNode } from "react";
import { toPoints, type Point } from "@/lib/svg";
import { cn } from "@/lib/utils";

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface FlowNode {
  name: string;
  detail: string;
  highlight?: boolean;
}

export interface FlowArrow<Id extends string> {
  from: Id;
  to: Id;
  label?: string;
  /** Moves one of a pair of parallel arrows to its own side. */
  shift?: number;
}

/** Straight line between facing edges, centred on the narrower box. */
function connect(a: Box, b: Box, shift: number): [Point, Point] {
  if (a.x + a.w <= b.x || b.x + b.w <= a.x) {
    const small = a.h <= b.h ? a : b;
    const y = small.y + small.h / 2 + shift;
    return a.x < b.x
      ? [[a.x + a.w, y], [b.x, y]]
      : [[a.x, y], [b.x + b.w, y]];
  }
  const small = a.w <= b.w ? a : b;
  const x = small.x + small.w / 2 + shift;
  return a.y < b.y
    ? [[x, a.y + a.h], [x, b.y]]
    : [[x, a.y], [x, b.y + b.h]];
}

/**
 * Labelled boxes joined by straight arrows. The boxes are passed separately so
 * one diagram can be laid out differently for wide screens and phones.
 */
export function FlowDiagram<Id extends string>({
  viewBox,
  label,
  nodes,
  arrows,
  boxes,
  className,
  children,
}: {
  viewBox: string;
  label: string;
  nodes: Record<Id, FlowNode>;
  arrows: readonly FlowArrow<Id>[];
  boxes: Record<Id, Box>;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={cn("mx-auto w-full", className)}
    >
      {arrows.map(({ from, to, label: text, shift = 0 }) => {
        const [start, end] = connect(boxes[from], boxes[to], shift);
        const dx = Math.sign(end[0] - start[0]);
        const dy = Math.sign(end[1] - start[1]);
        const midX = (start[0] + end[0]) / 2;
        const midY = (start[1] + end[1]) / 2;
        // Keeps a pair's labels on their outer sides.
        const before = shift < 0;
        return (
          <g key={`${from}-${to}`}>
            <polyline
              points={toPoints([start, [end[0] - dx * 7, end[1] - dy * 7]])}
              stroke="var(--accent)"
              strokeWidth="1.8"
            />
            <polygon
              points={toPoints([
                end,
                [end[0] - dx * 9 - dy * 4.5, end[1] - dy * 9 - dx * 4.5],
                [end[0] - dx * 9 + dy * 4.5, end[1] - dy * 9 + dx * 4.5],
              ])}
              fill="var(--accent)"
            />
            {text && (
              <text
                x={dx ? midX : midX + (before ? -8 : 8)}
                y={dx ? midY + (shift > 0 ? 17 : -8) : midY + 4.5}
                textAnchor={dx ? "middle" : before ? "end" : "start"}
                fontSize="13"
                fill="var(--muted-foreground)"
              >
                {text}
              </text>
            )}
          </g>
        );
      })}
      {(Object.keys(boxes) as Id[]).map((id) => {
        const { x, y, w, h } = boxes[id];
        const { name, detail, highlight } = nodes[id];
        return (
          <g key={id} textAnchor="middle">
            <rect
              x={x}
              y={y}
              width={w}
              height={h}
              rx="10"
              fill="var(--card)"
              stroke={highlight ? "var(--accent)" : "var(--border)"}
              strokeWidth="1.5"
            />
            <text
              x={x + w / 2}
              y={y + h / 2 - 3}
              fontSize="16"
              fontWeight="600"
              fill="var(--foreground)"
            >
              {name}
            </text>
            <text
              x={x + w / 2}
              y={y + h / 2 + 17}
              fontSize="13"
              fill="var(--muted-foreground)"
            >
              {detail}
            </text>
          </g>
        );
      })}
      {children}
    </svg>
  );
}
