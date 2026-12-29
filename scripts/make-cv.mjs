// Prints the /cv page to public/Dhanushka-Kariyawasam-CV.pdf using Microsoft Edge (Windows).
// Usage: npm run cv
import { execFileSync, spawn } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

const edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const out = path.resolve("public/Dhanushka-Kariyawasam-CV.pdf");
const port = 3199;

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(port)], {
  stdio: "inherit",
});

try {
  const url = `http://localhost:${port}/cv`;
  let ready = false;
  for (let i = 0; i < 40 && !ready; i++) {
    ready = await fetch(url).then((r) => r.ok, () => false);
    if (!ready) await new Promise((r) => setTimeout(r, 250));
  }
  if (!ready) throw new Error("The site did not start.");

  execFileSync(edge, [
    "--headless",
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--user-data-dir=${mkdtempSync(path.join(tmpdir(), "cv-"))}`,
    "--virtual-time-budget=5000",
    `--print-to-pdf=${out}`,
    url,
  ]);
  console.log(`Saved ${out}`);
} finally {
  server.kill();
}
