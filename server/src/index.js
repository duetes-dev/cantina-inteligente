import { config } from './config.js';
import { pool } from './db.js';
import { createApp } from './app.js';

const settings = config();
const server = createApp(pool, settings).listen(settings.port, () => console.log(`API disponível na porta ${settings.port}`));
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close(async () => { await pool.end(); process.exit(0); }));
