import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const indexFile = join(root, "dist", "index.html");
const ssrEntry = join(root, "dist-ssr", "entry-server.js");
const rootMarker = '<div id="root">';
const fallbackMarker = '<div class="boot-fallback"';
const fallbackEndMarker = "<!--boot-fallback-end-->";

try {
  const { render } = await import(pathToFileURL(ssrEntry).href);
  const html = render();

  if (!html.trim()) throw new Error("render() returned no markup");

  const template = await readFile(indexFile, "utf8");
  const rootStart = template.indexOf(rootMarker);
  const fallbackStart = template.indexOf(fallbackMarker, rootStart);
  const fallbackEnd = template.indexOf(fallbackEndMarker, fallbackStart);

  if (rootStart === -1 || fallbackStart === -1 || fallbackEnd === -1) {
    throw new Error(`root or boot fallback markers not found in ${indexFile}`);
  }

  const page =
    template.slice(0, rootStart) +
    `<div id="root" data-prerendered="true">` +
    html +
    template.slice(fallbackEnd + fallbackEndMarker.length);

  await writeFile(indexFile, page);
  console.log(`Prerendered ${html.length} characters into dist/index.html`);
} catch (error) {
  // Keep the deployable client-only build rather than failing the release.
  console.warn(`Prerender skipped: ${error.message}`);
}
