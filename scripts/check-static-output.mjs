import { access, readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("dist/site");
const htmlFiles = [];

async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile() && entry.name.endsWith(".html")) htmlFiles.push(full);
  }
}

await walk(root);
if (htmlFiles.length === 0) throw new Error("No HTML pages found in dist/site/");

const missing = [];
for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const refs = html.matchAll(/(?:src|href)\s*=\s*["']([^"'#]+)["']/gi);
  for (const [, raw] of refs) {
    if (/^(?:https?:|mailto:|tel:|data:|javascript:|\/)/i.test(raw)) continue;
    const target = path.resolve(path.dirname(file), decodeURIComponent(raw.split("?")[0]));
    if (!target.startsWith(root + path.sep) && target !== root) continue;
    try {
      await access(target);
    } catch {
      missing.push({ page: path.relative(root, file), target: path.relative(root, target) });
    }
  }
}

if (missing.length) {
  for (const item of missing) console.error(`Missing reference: ${item.page} -> ${item.target}`);
  process.exitCode = 1;
} else {
  console.log(`Validated ${htmlFiles.length} HTML pages: all local href/src targets exist.`);
}
