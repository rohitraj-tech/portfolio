import type { StaticImageData } from "next/image";
import resumeLens from "./resumelens.webp";
import sketchBoard from "./sketchboard.webp";
import analysis from "./resumelens-analysis.png";
import editor from "./sketchboard-light.png";

import { additionalProjects } from "./additional-projects";

export type Screenshot = { image: StaticImageData; alt: string; label: string };

export interface Project {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  features: string[];
  challenge: string;
  approach: string;
  flashcard: { question: string; headline: string; answer: string };
  screenshots: Screenshot[];
  evidence?: { title: string; summary: string; report: string };
  skills: { area: string; example: string; tools: string[] }[];
  github: string | null;
  // Null marks a missing asset or an unverified demo URL.
  demo: string | null;
}

export const projects: Project[] = [
  {
    slug: "resumelens-ai",
    flashcard: {
      question: "How can applicants verify a skill match?",
      headline: "Trace it to the source.",
      answer: "Each match links to a quote and its position in the resume. Applicants can check the evidence before accepting a suggestion.",
    },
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
    skills: [
      {
        area: "Backend & queues",
        example: "Process resume comparisons in the background and let users cancel pending jobs.",
        tools: ["Node.js", "Express", "MongoDB", "BullMQ", "Redis"],
      },
      {
        area: "Testing & delivery",
        example: "Check browser workflows and trace queued requests through to saved results under load.",
        tools: ["Playwright", "Vitest", "Supertest", "k6", "GitHub Actions"],
      },
    ],
    evidence: {
      title: "Did every queued analysis finish?",
      summary: "In a local k6 run with a mock provider, all 2,938 accepted jobs produced saved analyses. The parser also returned 1,385 busy responses during uploads. Production capacity remains unverified.",
      report: "https://github.com/rohitraj-tech/ResumeLens-ai/blob/main/docs/LOAD_TEST_RESULTS.md",
    },
    screenshots: [
      {
        image: resumeLens,
        label: "Workspace",
        alt: "ResumeLens AI workspace with synthetic resume analyses, skill coverage and suggested improvements.",
      },
      {
        image: analysis,
        label: "Match analysis",
        alt: "Mock analysis of a synthetic resume showing skill coverage, a missing Python requirement and the score breakdown.",
      },
    ],
    github: "https://github.com/rohitraj-tech/ResumeLens-ai",
    demo: null,
  },
  {
    slug: "sketchboard",
    flashcard: {
      question: "What happens when two people edit the same shape offline?",
      headline: "Keep both edits for review.",
      answer: "IndexedDB queues changes on each device. On reconnect, the server checks the shape's version. If both people changed it, they can choose which edit to keep.",
    },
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
    skills: [
      {
        area: "Frontend & graphics",
        example: "Build a drawing surface with shape selection, connectors and grid snapping.",
        tools: ["React", "TypeScript", "Tailwind CSS", "Canvas 2D"],
      },
      {
        area: "Offline & real-time sync",
        example: "Save edits on the device, replay changes on reconnect and flag conflicting versions.",
        tools: ["IndexedDB", "Socket.IO", "MongoDB"],
      },
    ],
    evidence: {
      title: "Did everyone see the same edits?",
      summary: "In two local bursts, each of 110 Socket.IO clients received all 110 committed operation IDs. The 95th percentile for edit acknowledgements was 2.76 seconds in one run and 6.31 in the other. Both runs used one machine and simulated clients.",
      report: "https://github.com/rohitraj-tech/SketchBoard/blob/master/docs/TESTING.md#collaboration-load-test",
    },
    screenshots: [
      {
        image: sketchBoard,
        label: "Dark canvas",
        alt: "SketchBoard dark editor with a square connected to a circle on a dotted canvas.",
      },
      {
        image: editor,
        label: "Light canvas",
        alt: "SketchBoard in light mode with canvas properties, grid and alignment controls beside two connected shapes.",
      },
    ],
    github: "https://github.com/rohitraj-tech/SketchBoard",
    demo: null,
  },
  ...additionalProjects,
];
