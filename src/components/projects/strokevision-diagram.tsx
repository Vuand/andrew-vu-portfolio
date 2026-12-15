import {
  FlowDiagram,
  type Box,
  type FlowArrow,
  type FlowNode,
} from "@/components/projects/flow-diagram";

/**
 * StrokeVision at the level of detail that is already public. Internals (the
 * models, what is measured, how tips are chosen) stay out of this drawing.
 */
type Node = "app" | "api" | "storage" | "workers" | "database";

const NODES: Record<Node, FlowNode> = {
  app: { name: "iPhone app", detail: "React Native" },
  api: { name: "API", detail: "FastAPI" },
  storage: { name: "Video storage", detail: "AWS S3" },
  workers: { name: "Worker pool", detail: "Pose estimation", highlight: true },
  database: { name: "Database", detail: "PostgreSQL" },
};

const ARROWS: readonly FlowArrow<Node>[] = [
  { from: "app", to: "api", label: "request", shift: -9 },
  { from: "api", to: "app", label: "feedback", shift: 9 },
  { from: "app", to: "storage", label: "video" },
  { from: "api", to: "workers", label: "job" },
  { from: "storage", to: "workers", label: "video" },
  { from: "workers", to: "database", label: "results" },
  { from: "database", to: "api", label: "history" },
];

const box = (x: number, y: number, w = 150, h = 66): Box => ({ x, y, w, h });

/** The same five boxes, laid out for wide screens and, turned, for phones. */
const LAYOUTS: readonly {
  viewBox: string;
  className: string;
  boxes: Record<Node, Box>;
}[] = [
  {
    viewBox: "0 0 700 232",
    className: "hidden max-w-[700px] sm:block",
    boxes: {
      app: box(10, 10),
      api: box(275, 10),
      storage: box(10, 156),
      workers: box(275, 156),
      database: box(540, 10, 150, 212),
    },
  },
  {
    viewBox: "0 0 380 392",
    className: "sm:hidden",
    boxes: {
      app: box(5, 5),
      api: box(5, 156),
      storage: box(225, 5),
      workers: box(225, 156),
      database: box(5, 316, 370, 66),
    },
  },
];

export function StrokeVisionDiagram() {
  return LAYOUTS.map((layout) => (
    <FlowDiagram
      key={layout.viewBox}
      {...layout}
      nodes={NODES}
      arrows={ARROWS}
      label="StrokeVision architecture. The iPhone app uploads video to AWS S3 and talks to a FastAPI service. The API hands each swing to a background worker pool, which reads the video, estimates the player's pose, and saves the results to PostgreSQL. The API returns feedback to the app."
    />
  ));
}
