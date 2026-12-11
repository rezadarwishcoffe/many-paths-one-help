import { cp, mkdir, readdir, rm } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const output = new URL("../dist/", import.meta.url);
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

// Copy the landing page and every hand-authored static page.
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith(".html")) {
    await cp(new URL(entry.name, root), new URL(entry.name, output));
  }
}

// Preserve static assets, public files, and nested support pages.
for (const directory of ["assets", "public", "support"]) {
  await cp(new URL(directory, root), new URL(directory, output), { recursive: true });
}
console.log("Static site prepared in dist/ with all HTML pages, assets, public files and support pages.");
