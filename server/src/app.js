import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { createChatHandler } from './chat.js';
import { perIpLimiters } from './limits.js';

/**
 * Builds the Express app from prepared dependencies (see deps.js). No listening, no
 * side effects: tests import this directly.
 */
export function createApp(deps) {
  const { config, logger } = deps;
  const handleChat = createChatHandler(deps);
  const app = express();

  // Render sits behind one proxy. Without this every user would share one IP for rate limiting.
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(helmet());

  // Request log: one content-free line per request. /health is not logged (UptimeRobot pings it).
  app.use((req, res, next) => {
    if (req.path === '/health') return next();
    const start = process.hrtime.bigint();
    res.on('finish', () => {
      const m = res.locals.meta || {};
      logger.request({
        method: req.method,
        path: req.path === '/chat' ? '/chat' : 'other', // never log arbitrary paths (they're user input)
        status: res.statusCode,
        ms: Number((process.hrtime.bigint() - start) / 1_000_000n),
        provider: m.provider ?? undefined,
        fallback_reason: m.fallback_reason ?? undefined,
        output_rejected: m.output_rejected ?? undefined,
      });
    });
    next();
  });

  const allowed = new Set(config.allowedOrigins);
  app.use(
    cors({
      // Requests without an Origin (curl, UptimeRobot) are allowed; CORS only governs browsers.
      origin: (origin, cb) => cb(null, !origin || allowed.has(origin)),
      methods: ['GET', 'POST'],
      allowedHeaders: ['Content-Type'],
      maxAge: 600,
    }),
  );

  app.get('/health', (req, res) => {
    res.set('Cache-Control', 'no-store').json({ ok: true });
  });

  const killSwitch = (req, res, next) => (config.chatEnabled ? next() : res.status(503).json({ error: 'disabled' }));
  const requireJson = (req, res, next) => (req.is('application/json') ? next() : res.status(415).json({ error: 'bad_content_type' }));

  app.post(
    '/chat',
    killSwitch,
    ...perIpLimiters(config.limits),
    requireJson,
    express.json({ limit: '16kb', strict: true }),
    async (req, res) => {
      const ctrl = new AbortController();
      // If the user leaves (closes the page), stop waiting on the AI. 'close' also fires after
      // a normal response, by which point aborting is a no-op.
      res.on('close', () => ctrl.abort());
      const out = await handleChat(req.body, { signal: ctrl.signal });
      res.locals.meta = out.meta;
      if (out.status === 429 || (out.status === 503 && out.body.error === 'busy')) res.set('Retry-After', '10');
      res.set('Cache-Control', 'no-store').status(out.status).json(out.body);
    },
  );

  app.use((req, res) => res.status(404).json({ error: 'not_found' }));

  // Error handler: fixed codes only. Express's default would echo details; we never do.
  // eslint-disable-next-line no-unused-vars
  app.use((err, req, res, next) => {
    if (err?.type === 'entity.parse.failed') return res.status(400).json({ error: 'bad_request' });
    if (err?.type === 'entity.too.large') return res.status(413).json({ error: 'too_large' });
    if (err?.type === 'encoding.unsupported' || err?.type === 'charset.unsupported') return res.status(415).json({ error: 'bad_content_type' });
    logger.error('unhandled', err);
    res.status(500).json({ error: 'internal' });
  });

  return app;
}
