import bcrypt from 'bcryptjs';
import { readFile } from 'node:fs/promises';
import { pool } from '../src/db.js';

const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.SEED_ADMIN_PASSWORD;
if (!email || !password || password.length < 10 || Buffer.byteLength(password, 'utf8') > 72) throw new Error('Configure SEED_ADMIN_EMAIL e SEED_ADMIN_PASSWORD (mínimo 10 caracteres e máximo 72 bytes) no .env.');
const client = await pool.connect();
try {
  await client.query('BEGIN');
  await client.query('INSERT INTO users (name, email, password_hash, role) VALUES ($1,$2,$3,$4) ON CONFLICT (email) DO NOTHING', ['Equipe da cantina', email, await bcrypt.hash(password, 12), 'staff']);
  const seedSql = await readFile(new URL('../sql/seed.sql', import.meta.url), 'utf8');
  await client.query(seedSql);
  await client.query('COMMIT');
  console.log('Dados de demonstração criados. Usuário da cantina:', email);
} catch (error) { await client.query('ROLLBACK'); console.error(error.message); process.exitCode = 1; }
finally { client.release(); await pool.end(); }
