import { readFile } from 'node:fs/promises';
import { pool } from '../src/db.js';

try {
  await pool.query(await readFile(new URL('../sql/migrations/001_store_settings.sql', import.meta.url), 'utf8'));
  console.log('Migração das configurações da cantina aplicada.');
} catch (error) {
  console.error('Não foi possível aplicar a migração:', error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
