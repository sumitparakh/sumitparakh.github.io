import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve(process.cwd(), "out");
const indexPath = path.join(outDir, "index.html");
const notFoundPath = path.join(outDir, "404.html");

if (!fs.existsSync(indexPath)) {
  console.error("postbuild: out/index.html was not produced.");
  process.exit(1);
}

const requiredFiles = ["llms.txt", "llms-full.txt", "work.json", "og.png"];
for (const file of requiredFiles) {
  if (!fs.existsSync(path.join(outDir, file))) {
    console.error(`postbuild: missing out/${file}`);
    process.exit(1);
  }
}

const indexHtml = fs.readFileSync(indexPath, "utf8");
const redirectScript =
  '<script>(function(){var l=window.location;if(l.pathname!=="/"&&!l.hash){var p=l.pathname.replace(/^\\/+/, "");l.replace("/#/"+p+l.search);}})();</script><meta name="robots" content="noindex">';

if (!indexHtml.includes("</head>")) {
  console.error("postbuild: out/index.html is missing a closing head tag.");
  process.exit(1);
}

const notFoundHtml = indexHtml.replace(
  "</head>",
  `${redirectScript}</head>`,
);
fs.writeFileSync(notFoundPath, notFoundHtml, "utf8");
fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");

console.log("postbuild: wrote out/404.html redirect shell and out/.nojekyll.");
