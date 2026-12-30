import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const blockedPaths = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/metadata.json',
]);

app.use((req, res, next) => {
  const normalized = req.path.toLowerCase();
  if (
    blockedPaths.has(normalized) ||
    normalized.startsWith('/node_modules') ||
    normalized.startsWith('/.git')
  ) {
    return res.status(404).send('Not found');
  }
  next();
});

app.use(express.static(__dirname, { index: 'index.html' }));

app.listen(PORT, HOST, () => {
  console.log(`Static site running at http://${HOST}:${PORT}`);
});
