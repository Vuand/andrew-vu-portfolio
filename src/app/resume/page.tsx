import type { Metadata } from "next";
import { ResumeContent } from "./resume-content";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Andrew Vu — AI infrastructure engineer, founder of StrokeVision, and former NCAA Division I tennis player.",
};

export default function ResumePage() {
  return <ResumeContent />;
}
