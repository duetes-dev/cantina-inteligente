import { readFile } from "node:fs/promises";
import { pool } from "../src/db.js";

const migrations = [
  "../sql/migrations/001_store_settings.sql",
  "../sql/migrations/002_product_images.sql",
];

try {
  for (const migration of migrations) {
    const sql = await readFile(new URL(migration, import.meta.url), "utf8");
    await pool.query(sql);
    console.log(`Migração aplicada: ${migration}`);
  }

  console.log("Todas as migrações foram aplicadas.");
} catch (error) {
  console.error("Não foi possível aplicar a migração:", error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}