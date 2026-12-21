import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { pathToFileURL } from 'url';

/**
 * Local Vite Dev Middleware mounting Vercel /api/* endpoints cleanly during `npm run dev`
 */
function localApiMiddlewarePlugin(): Plugin {
  return {
    name: 'local-api-routes',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        if (!url || !url.startsWith('/api/')) return next();

        const routeName = url.replace('/api/', '').replace(/[^a-zA-Z0-9_-]/g, '');
        if (!routeName || routeName.startsWith('_')) return next();

        try {
          const modPath = pathToFileURL(path.resolve(__dirname, `api/${routeName}.js`)).href;
          const mod = await import(`${modPath}?t=${Date.now()}`);
          const handler = mod.default;
          if (typeof handler !== 'function') return next();

          // Parse JSON body for POST/PUT requests
          if (req.method === 'POST' || req.method === 'PUT') {
            const chunks: Buffer[] = [];
            for await (const chunk of req) {
              chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
            }
            const raw = Buffer.concat(chunks).toString('utf8');
            try {
              (req as any).body = raw ? JSON.parse(raw) : {};
            } catch {
              (req as any).body = raw;
            }
          }

          // Express/Vercel style response shims
          const wrappedRes: any = res;
          wrappedRes.status = (code: number) => {
            res.statusCode = code;
            return wrappedRes;
          };
          wrappedRes.json = (payload: any) => {
            if (!res.getHeader('Content-Type')) {
              res.setHeader('Content-Type', 'application/json');
            }
            res.end(JSON.stringify(payload));
            return wrappedRes;
          };

          await handler(req, wrappedRes);
        } catch (err) {
          next(err);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApiMiddlewarePlugin()],
  build: {
    target: 'es2020',
    minify: 'esbuild',
    cssMinify: true,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) {
              return 'vendor-react';
            }
            if (id.includes('@designcodeio/threeui') || id.includes('three')) {
              return 'vendor-three';
            }
            if (id.includes('framer-motion')) {
              return 'vendor-framer';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-lucide';
            }
            return 'vendor-libs';
          }
        },
      },
    },
  },
  server: {
    port: 3000,
    open: false,
  },
});
