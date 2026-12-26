/* global URL, process, fetch, AbortSignal, Buffer, console */
import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";

const destination = "public/Rohit-Raj-Resume.pdf";

async function prepareResume() {
  if (existsSync(destination)) return;

  // Git deployments omit the personal PDF. Only accept an approved public asset.
  const source = new URL(process.env.RESUME_URL ?? "");
  if (source.protocol !== "https:" || source.username || source.password || source.search || source.hash) {
    throw new Error("Expected a public HTTPS PDF URL without credentials or query parameters.");
  }
  const response = await fetch(source, { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (!response.ok || !response.body) throw new Error("Resume unavailable.");
  const chunks = [];
  let size = 0;
  for await (const chunk of response.body) {
    size += chunk.length;
    if (size > 5 * 1024 * 1024) throw new Error("Resume exceeds 5 MiB.");
    chunks.push(chunk);
  }
  const pdf = Buffer.concat(chunks);
  if (pdf.subarray(0, 5).toString() !== "%PDF-" || !pdf.includes("%%EOF")) {
    throw new Error("Invalid resume PDF.");
  }
  await mkdir("public", { recursive: true });
  await writeFile(destination, pdf, { flag: "wx" });
}

try {
  await prepareResume();
} catch {
  // Avoid printing input URLs or upstream error details to deployment logs.
  console.error("Provide the approved local PDF or set RESUME_URL to a direct public HTTPS PDF under 5 MiB.");
  process.exitCode = 1;
}
