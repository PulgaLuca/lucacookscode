import fs from "node:fs";
import path from "node:path";

const postsDir = path.resolve("content/posts");
const required = ["title", "description", "date", "category"];
let failed = false;

for (const filename of fs.readdirSync(postsDir).filter((name) => name.endsWith(".md"))) {
  const source = fs.readFileSync(path.join(postsDir, filename), "utf8");
  const frontmatter = source.match(/^---\n([\s\S]*?)\n---/);
  if (!frontmatter) { console.error(`${filename}: frontmatter mancante`); failed = true; continue; }
  for (const field of required) {
    if (!new RegExp(`^${field}:`, "m").test(frontmatter[1])) { console.error(`${filename}: campo ${field} mancante`); failed = true; }
  }
  if (!/^\d{4}-\d{2}-\d{2}-/.test(filename)) console.warn(`${filename}: consigliato prefisso YYYY-MM-DD-`);
}
if (failed) process.exit(1);
console.log("Contenuti validi.");
