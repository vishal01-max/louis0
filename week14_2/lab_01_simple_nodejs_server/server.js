// server.js — Week 14.2 | Bohara Vishal | Gachon University
require('dotenv').config();

const http = require('http');
const fs = require('fs/promises');
const path = require('path');

const PORT = Number(process.env.PORT) || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

function sendText(res, status, message) {
  res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(message);
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data, null, 2));
}

const server = http.createServer(async (req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  console.log(new Date().toISOString(), req.method, req.url);

  try {
    if (req.method === 'GET' && pathname === '/') {
      sendText(res, 200, 'Welcome to Vishal Bohara’s Node.js server!');
    } else if (req.method === 'GET' && pathname === '/time') {
      sendJson(res, 200, { time: new Date().toISOString() });
    } else if (req.method === 'GET' && pathname === '/data') {
      const data = JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
      sendJson(res, 200, data);
    } else {
      sendText(res, 404, 'Not Found');
    }
  } catch (error) {
    console.error('Request error:', error.message);
    if (!res.headersSent) sendJson(res, 500, { error: 'Internal Server Error' });
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
