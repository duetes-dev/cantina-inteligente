import { pool } from '../src/db.js';

try {
  const { rows } = await pool.query('SELECT current_database() AS database');
  console.log(`Conexão PostgreSQL estabelecida. Banco: ${rows[0].database}`);
} catch (error) {
  if (error.code === '28P01') {
    console.error('Autenticação PostgreSQL recusada. Confira o usuário e a senha em .env.');
  } else {
    console.error(`Não foi possível conectar ao PostgreSQL (${error.code || 'erro de configuração'}). Confira DATABASE_URL em .env.`);
  }
  process.exitCode = 1;
} finally {
  await pool.end();
}
