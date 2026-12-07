'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');
const db = new DatabaseSync(path.join(__dirname, 'projects.db'));
const root = path.join(__dirname, 'public');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.pdf': 'application/pdf' };
const server = http.createServer((req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
        res.writeHead(405); return res.end();
    }
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname === '/api/projects') {
        const rows = db.prepare('SELECT id, title, technology, description FROM projects ORDER BY id').all();
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        return res.end(req.method === 'HEAD' ? undefined : JSON.stringify(rows));
    }
    let file;
    try { file = path.resolve(root, '.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname)); }
    catch { res.writeHead(400); return res.end('Bad request'); }
    if (!file.startsWith(root + path.sep) || !types[path.extname(file)]) {
        res.writeHead(404); return res.end('Not found');
    }
    fs.readFile(file, (error, data) => {
        if (error) { res.writeHead(404); return res.end('Not found'); }
        res.writeHead(200, { 'Content-Type': types[path.extname(file)], 'X-Content-Type-Options': 'nosniff' });
        res.end(req.method === 'HEAD' ? undefined : data);
    });
});
server.listen(process.env.PORT || 3000, '0.0.0.0', () => console.log('Portfolio server ready'));
