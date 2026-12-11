import { readFile, writeFile } from "node:fs/promises";
import { renderHome } from "../dist-ssr/entry-server.js";

const homeFile = new URL("../dist/index.html", import.meta.url);
const blogFile = new URL("../dist/blog-shell.html", import.meta.url);
const shell = await readFile(homeFile, "utf8");
const emptyRoot = '<div id="root"></div>';

if (!shell.includes(emptyRoot)) {
  throw new Error("The built HTML is missing the React root.");
}

await writeFile(blogFile, shell);
await writeFile(
  homeFile,
  shell.replace(emptyRoot, () => `<div id="root">${renderHome()}</div>`)
);
