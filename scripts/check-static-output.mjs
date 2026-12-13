import { access, readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("dist/site");
const basePath = "/many-paths-one-help";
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
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(raw)) continue;
    const pathname = decodeURIComponent(raw.split(/[?#]/, 1)[0]);
    if (!pathname) continue;
    const deployedPath = pathname.startsWith(`${basePath}/`)
      ? pathname.slice(basePath.length)
      : pathname;
    const target = path.resolve(
      deployedPath.startsWith("/") ? root : path.dirname(file),
      deployedPath.replace(/^\/+/, ""),
    );
    const relativeTarget = path.relative(root, target);
    if (relativeTarget.startsWith("..") || path.isAbsolute(relativeTarget)) {
      missing.push({ page: path.relative(root, file), target: pathname });
      continue;
    }
    try {
      const targetStat = await stat(target);
      if (targetStat.isDirectory()) await access(path.join(target, "index.html"));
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
