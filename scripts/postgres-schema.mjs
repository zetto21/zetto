import pg from "pg";

export function createPostgresPool(connectionString) {
  const { protocol } = new URL(connectionString);
  if (protocol !== "postgres:" && protocol !== "postgresql:") {
    throw new Error("DATABASE_URL must use a PostgreSQL URL");
  }
  return new pg.Pool({ connectionString, connectionTimeoutMillis: 5000 });
}

export async function initializePostgres(pool) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(618320487)");
    await client.query(`CREATE TABLE IF NOT EXISTS zetto_posts (
      slug TEXT PRIMARY KEY,
      article TEXT NOT NULL,
      published INTEGER NOT NULL,
      version INTEGER NOT NULL DEFAULT 1,
      sequence BIGINT GENERATED ALWAYS AS IDENTITY UNIQUE
    )`);
    await client.query(`CREATE TABLE IF NOT EXISTS zetto_sessions (
      id TEXT PRIMARY KEY,
      expires BIGINT NOT NULL
    )`);
    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}
