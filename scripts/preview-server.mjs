import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import zlib from "node:zlib";

const outDir = path.resolve(process.cwd(), "out");
const port = Number(process.env.PORT ?? 4173);
const host = process.env.HOST ?? "127.0.0.1";

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".map": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
};

const compressibleExtensions = new Set([
  ".html",
  ".js",
  ".css",
  ".json",
  ".txt",
  ".xml",
  ".svg",
  ".webmanifest",
  ".map",
]);

if (!fs.existsSync(outDir)) {
  console.error("preview: out/ not found. Run npm run build first.");
  process.exit(1);
}

function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const relative = decoded === "/" ? "/index.html" : decoded;
  const target = path.resolve(outDir, `.${relative}`);

  if (!target.startsWith(outDir)) return null;

  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    const indexCandidate = path.join(target, "index.html");
    return fs.existsSync(indexCandidate) ? indexCandidate : null;
  }

  return fs.existsSync(target) && fs.statSync(target).isFile() ? target : null;
}

function sendFile(request, response, file, statusCode) {
  const ext = path.extname(file).toLowerCase();
  const headers = {
    "Content-Type": mimeTypes[ext] ?? "application/octet-stream",
    "Cache-Control": file.includes(`${path.sep}_next${path.sep}static${path.sep}`)
      ? "public, max-age=31536000, immutable"
      : "public, max-age=0, must-revalidate",
  };

  const body = fs.readFileSync(file);
  const acceptsGzip = (request.headers["accept-encoding"] ?? "").includes("gzip");

  if (acceptsGzip && compressibleExtensions.has(ext) && body.length > 1024) {
    const compressed = zlib.gzipSync(body);
    headers["Content-Encoding"] = "gzip";
    headers["Vary"] = "Accept-Encoding";
    headers["Content-Length"] = compressed.length;
    response.writeHead(statusCode, headers);
    response.end(compressed);
    return;
  }

  headers["Content-Length"] = body.length;
  response.writeHead(statusCode, headers);
  response.end(body);
}

const server = http.createServer((request, response) => {
  const urlPath = request.url ?? "/";
  const file = resolveFile(urlPath);

  if (file) {
    sendFile(request, response, file, 200);
    return;
  }

  const notFound = path.join(outDir, "404.html");
  if (fs.existsSync(notFound)) {
    sendFile(request, response, notFound, 404);
    return;
  }

  response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  response.end("Not found");
});

server.listen(port, host, () => {
  console.log(`Preview server: http://${host}:${port}`);
  console.log("Serving out/ with GitHub Pages style 404.html fallback, gzip, and cache headers.");
});
