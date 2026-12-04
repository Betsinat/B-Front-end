import { ConfigError, loadConfig } from './config.js';
import { buildDeps } from './deps.js';
import { createApp } from './app.js';

// Local development: read server/.env if present (Render sets real env vars).
try {
  process.loadEnvFile(new URL('../.env', import.meta.url));
} catch {
  /* no .env file: fine */
}

let deps;
try {
  deps = buildDeps(loadConfig());
} catch (err) {
  // Boot failures print the reason (config/data problems contain no user content and no key values).
  console.error(err instanceof ConfigError ? err.message : `Startup failed: ${err.message}`);
  process.exit(1);
}

const { config, logger } = deps;
const app = createApp(deps);
const server = app.listen(config.port, () => {
  logger.event('listening', { port: config.port, provider: config.providers.order.join('/') });
});

// Graceful shutdown: on deploy, finish answers already in progress (max 10s), accept no new ones.
let closing = false;
for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => {
    if (closing) return;
    closing = true;
    logger.event('shutting_down', { code: sig });
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 10_000).unref();
  });
}
process.on('unhandledRejection', (err) => logger.error('unhandled_rejection', err));
