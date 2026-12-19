import fs from 'node:fs';
import path from 'node:path';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Local Disk Save/Load Middleware Plugin for Habbies Personal Edition.
 * Persists user progress directly into `data/habbies-db.json` inside the workspace
 * during `npm run dev` and `npm run preview`, surviving browser cache clears & browser switches.
 */
function habbiesLocalDbPlugin(): Plugin {
  const dbDir = path.resolve(process.cwd(), 'data');
  const dbPath = path.join(dbDir, 'habbies-db.json');

  const handleApi = (req: IncomingMessage, res: ServerResponse, next: () => void) => {
    const urlPath = (req.url || '').split('?')[0];
    if (urlPath !== '/api/local-db') {
      next();
      return;
    }

    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');

    if (req.method === 'GET') {
      try {
        if (!fs.existsSync(dbPath)) {
          res.statusCode = 200;
          res.end(
            JSON.stringify({
              ok: true,
              exists: false,
              filePath: 'data/habbies-db.json',
              payload: null,
            })
          );
          return;
        }
        const raw = fs.readFileSync(dbPath, 'utf-8');
        const payload = JSON.parse(raw);
        res.statusCode = 200;
        res.end(
          JSON.stringify({
            ok: true,
            exists: true,
            filePath: 'data/habbies-db.json',
            payload,
          })
        );
      } catch (err) {
        res.statusCode = 500;
        res.end(
          JSON.stringify({
            ok: false,
            error: err instanceof Error ? err.message : String(err),
          })
        );
      }
      return;
    }

    if (req.method === 'POST') {
      let body = '';
      req.on('data', (chunk) => {
        body += chunk;
      });
      req.on('end', () => {
        try {
          const parsed = JSON.parse(body || '{}');
          if (!fs.existsSync(dbDir)) {
            fs.mkdirSync(dbDir, { recursive: true });
          }
          const savedAt = new Date().toISOString();
          const record = {
            version: 2,
            savedAt,
            data: parsed.data,
            syncConfig: parsed.syncConfig ?? null,
          };
          const tmpPath = `${dbPath}.tmp`;
          fs.writeFileSync(tmpPath, JSON.stringify(record, null, 2), 'utf-8');
          fs.renameSync(tmpPath, dbPath);

          res.statusCode = 200;
          res.end(
            JSON.stringify({
              ok: true,
              savedAt,
              filePath: 'data/habbies-db.json',
            })
          );
        } catch (err) {
          res.statusCode = 500;
          res.end(
            JSON.stringify({
              ok: false,
              error: err instanceof Error ? err.message : String(err),
            })
          );
        }
      });
      return;
    }

    res.statusCode = 405;
    res.end(JSON.stringify({ ok: false, error: 'Method not allowed' }));
  };

  return {
    name: 'habbies-local-disk-db',
    configureServer(server) {
      server.middlewares.use(handleApi);
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleApi);
    },
  };
}

export default defineConfig({
  plugins: [react(), habbiesLocalDbPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          icons: ['lucide-react'],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  },
});
