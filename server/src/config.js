import dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';
dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)) });

export function config() {
  const { DATABASE_URL, JWT_SECRET } = process.env;
  if (!DATABASE_URL) throw new Error('DATABASE_URL não configurada.');
  if (!JWT_SECRET || JWT_SECRET.length < 32) throw new Error('JWT_SECRET deve ter pelo menos 32 caracteres.');
  return { databaseUrl: DATABASE_URL, jwtSecret: JWT_SECRET, port: Number(process.env.PORT || 3001), clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173' };
}
