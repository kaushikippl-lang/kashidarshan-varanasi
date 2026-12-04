const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { DatabaseSync } = require("node:sqlite");

const PORT = process.env.PORT || 3000;
const ROOT_DIR = __dirname;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Mahadev@#$321";
const activeTokens = new Set();

function isAdmin(req) {
  return activeTokens.has(req.headers["x-admin-token"]);
}

// Initialize SQLite database
const db = new DatabaseSync(path.join(ROOT_DIR, "kashi.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS vlogs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    creator TEXT NOT NULL,
    location TEXT NOT NULL,
    link TEXT,
    note TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS qa_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    text TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        reject(err);
      }
    });
  });
}

function sendJSON(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  const urlPath = req.url.split("?")[0];

  // --- ADMIN AUTH API ---
  if (urlPath === "/api/admin/login" && req.method === "POST") {
    try {
      const { password } = await parseBody(req);
      if (password === ADMIN_PASSWORD) {
        const token = crypto.randomBytes(24).toString("hex");
        activeTokens.add(token);
        return sendJSON(res, 200, { token });
      }
      return sendJSON(res, 401, { error: "Wrong password" });
    } catch {
      return sendJSON(res, 400, { error: "Invalid request" });
    }
  }

  if (urlPath === "/api/admin/logout" && req.method === "POST") {
    activeTokens.delete(req.headers["x-admin-token"]);
    return sendJSON(res, 200, { message: "Logged out" });
  }

  // --- VLOGS API ---
  if (urlPath === "/api/vlogs" && req.method === "GET") {
    const vlogs = db.prepare("SELECT * FROM vlogs ORDER BY id DESC").all();
    return sendJSON(res, 200, vlogs);
  }

  if (urlPath === "/api/vlogs" && req.method === "POST") {
    try {
      const { title, creator, location, link, note } = await parseBody(req);
      if (!title || !creator || !location || !note) {
        return sendJSON(res, 400, { error: "Missing required fields" });
      }
      const insert = db.prepare(
        "INSERT INTO vlogs (title, creator, location, link, note) VALUES (?, ?, ?, ?, ?)"
      );
      const result = insert.run(title, creator, location, link || "", note);
      return sendJSON(res, 201, { id: result.lastInsertRowid, message: "Vlog saved" });
    } catch {
      return sendJSON(res, 400, { error: "Invalid JSON data" });
    }
  }

  if (urlPath === "/api/vlogs" && req.method === "DELETE") {
    if (!isAdmin(req)) return sendJSON(res, 401, { error: "Unauthorized" });
    const id = new URL(req.url, `http://localhost:${PORT}`).searchParams.get("id");
    if (!id) return sendJSON(res, 400, { error: "ID required" });
    db.prepare("DELETE FROM vlogs WHERE id = ?").run(id);
    return sendJSON(res, 200, { message: "Vlog deleted" });
  }

  // --- Q&A API ---
  if (urlPath === "/api/qa" && req.method === "GET") {
    const posts = db.prepare("SELECT * FROM qa_posts ORDER BY id DESC").all();
    return sendJSON(res, 200, posts);
  }

  if (urlPath === "/api/qa" && req.method === "POST") {
    try {
      const { name, text } = await parseBody(req);
      if (!name || !text) {
        return sendJSON(res, 400, { error: "Name and text are required" });
      }
      const insert = db.prepare("INSERT INTO qa_posts (name, text) VALUES (?, ?)");
      const result = insert.run(name, text);
      return sendJSON(res, 201, { id: result.lastInsertRowid, message: "Post saved" });
    } catch {
      return sendJSON(res, 400, { error: "Invalid JSON data" });
    }
  }

  if (urlPath === "/api/qa" && req.method === "DELETE") {
    if (!isAdmin(req)) return sendJSON(res, 401, { error: "Unauthorized" });
    const id = new URL(req.url, `http://localhost:${PORT}`).searchParams.get("id");
    if (!id) return sendJSON(res, 400, { error: "ID required" });
    db.prepare("DELETE FROM qa_posts WHERE id = ?").run(id);
    return sendJSON(res, 200, { message: "Post deleted" });
  }

  // --- STATIC FILES ---
  const safePath = path
    .normalize(urlPath === "/" ? "/index.html" : urlPath)
    .replace(/^(\.\.[/\\])+/, "");
  const filePath = path.join(ROOT_DIR, safePath);

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(err.code === "ENOENT" ? 404 : 500, { "Content-Type": "text/html; charset=utf-8" });
      res.end(err.code === "ENOENT" ? "<h1>404 - Page Not Found</h1>" : "Server Error");
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { "Content-Type": MIME_TYPES[ext] || "application/octet-stream" });
    res.end(content);
  });
});

server.listen(PORT, () => {
  console.log(`KashiDarshan running at http://localhost:${PORT} (SQLite DB + Admin Auth active)`);
});
