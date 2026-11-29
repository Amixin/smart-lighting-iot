import http from "node:http";
import fs from "node:fs";
import path from "node:path";

// Nastavenie weboveho servera
const PORT = 8080;
const HOST = "127.0.0.1";
const ROOT = path.resolve("data");

// Podporovane typy suborov
const mimeTypes = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".json": "application/json"
};

// Vytvorenie lokalneho servera
const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${HOST}:${PORT}`);

    const fileName = url.pathname === "/"
        ? "index.html"
        : url.pathname.slice(1);

    const filePath = path.resolve(ROOT, fileName);

    // Ochrana pred pristupom mimo adresara data
    if (!filePath.startsWith(ROOT + path.sep)) {
        res.writeHead(403);
        res.end("Forbidden");
        return;
    }

    fs.readFile(filePath, (error, content) => {
        if (error) {
            res.writeHead(404);
            res.end("File not found");
            return;
        }

        const extension = path.extname(filePath);

        res.writeHead(200, {
            "Content-Type":
                mimeTypes[extension] ||
                "application/octet-stream"
        });

        res.end(content);
    });
});

// Spustenie servera
server.listen(PORT, HOST, () => {
    console.log(`Server: http://${HOST}:${PORT}`);
});