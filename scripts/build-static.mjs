import { access, cp, mkdir, readdir, rm } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const client = new URL("../dist/client/", import.meta.url);
const output = new URL("../dist/site/", import.meta.url);

// The public build must come from TanStack's prerendered app, not the old root index.html.
await access(new URL("index.html", client));
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(client, output, { recursive: true });

// Keep the hand-authored service pages available at their existing .html URLs,
// while the TanStack prerendered application owns the homepage and modern routes.
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith(".html") && entry.name !== "index.html") {
    await cp(new URL(entry.name, root), new URL(entry.name, output));
  }
}

// Retain original media/CSS assets and nested support content used by legacy pages.
for (const directory of ["assets", "public", "support"]) {
  await cp(new URL(directory, root), new URL(directory, output), { recursive: true });
}

console.log("Static site prepared in dist/site/ from TanStack prerender output plus legacy pages and assets.");
