import type { StaticImageData } from "next/image";
import resumeLens from "./resumelens.webp";
import sketchBoard from "./sketchboard.webp";

export interface Project {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  features: string[];
  challenge: string;
  approach: string;
  screenshot: { image: StaticImageData; alt: string } | null;
  github: string;
  // Null marks a missing asset or an unverified demo URL.
  demo: string | null;
}

export const projects: Project[] = [
  {
    slug: "resumelens-ai",
    title: "ResumeLens AI",
    description: "Compare a resume with a job description and trace each skill match back to the original text.",
    stack: ["React", "Express", "MongoDB", "BullMQ", "Redis"],
    features: [
      "Compare resume versions and review suggested changes.",
      "Inspect matched skills, gaps and supporting quotations.",
      "Export analysis reports as PDF, CSV or JSON.",
    ],
    challenge: "A match score alone leaves applicants guessing which parts of their resume support a requirement.",
    approach: "The analysis links findings to quotations and saved text offsets. Applicants can inspect the source before accepting a suggestion. For background analysis, BullMQ workers handle retries and cancellation. The default provider uses deterministic mock results, and the screenshot shows synthetic data.",
    screenshot: {
      image: resumeLens,
      alt: "ResumeLens AI workspace with synthetic resume analyses, skill coverage and suggested improvements.",
    },
    github: "https://github.com/rohitraj-tech/ResumeLens-ai",
    demo: null,
  },
  {
    slug: "sketchboard",
    title: "SketchBoard",
    description: "A browser whiteboard for drawing offline and collaborating on shared diagrams.",
    stack: ["React", "TypeScript", "Canvas 2D", "IndexedDB", "Socket.IO"],
    features: [
      "Draw freehand, connect shapes and snap to a grid.",
      "Recover earlier revisions from local checkpoints.",
      "Export boards as JSON, SVG or PNG.",
    ],
    challenge: "A dropped connection can interrupt shared editing. Two people may also change the same shape while one is offline.",
    approach: "IndexedDB saves local work and queues pending edits. When a shared board reconnects, the server orders operations and checks element versions. Conflicting edits stay available for review so collaborators can decide which version to keep.",
    screenshot: {
      image: sketchBoard,
      alt: "SketchBoard dark editor with a square connected to a circle on a dotted canvas.",
    },
    github: "https://github.com/rohitraj-tech/SketchBoard",
    demo: null,
  },
];
