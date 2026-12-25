import { DatabaseSync } from "node:sqlite";
import { resolve } from "node:path";
import { createBlogPool } from "./mysql-schema.mjs";
import { createPostgresPool, initializePostgres } from "./postgres-schema.mjs";

async function readSource() {
  if (process.env.MYSQL_SOURCE_URL) {
    const source = createBlogPool(process.env.MYSQL_SOURCE_URL);
    try {
      const [posts] = await source.query("SELECT slug, article, published, version FROM zetto_posts ORDER BY sequence");
      const [sessions] = await source.query("SELECT id, expires FROM zetto_sessions WHERE expires > ?", [Date.now()]);
      return { posts, sessions };
    } finally {
      await source.end();
    }
  }

  const source = new DatabaseSync(process.argv[2] ?? resolve(".blog/blog.sqlite"), { readOnly: true });
  try {
    const posts = source.prepare("SELECT slug, article, published, version FROM posts ORDER BY rowid").all();
    const sessions = source.prepare("SELECT id, expires FROM sessions WHERE expires > ?").all(Date.now());
    return { posts, sessions };
  } finally {
    source.close();
  }
}

if (!process.env.DATABASE_URL) throw new Error("PostgreSQL DATABASE_URL is required");
const pool = createPostgresPool(process.env.DATABASE_URL);
try {
  const { posts, sessions } = await readSource();
  await initializePostgres(pool);
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    let inserted = 0;
    for (const { slug, article, published, version } of posts) {
      const result = await client.query(`INSERT INTO zetto_posts (slug, article, published, version)
        VALUES ($1, $2, $3, $4) ON CONFLICT (slug) DO NOTHING`, [slug, article, published, version]);
      inserted += result.rowCount;
      if (result.rowCount === 0) {
        const { rows: [current] } = await client.query("SELECT article, published, version FROM zetto_posts WHERE slug = $1 FOR UPDATE", [slug]);
        if (current?.article !== article || current.published !== published || current.version !== version) {
          throw new Error("Existing PostgreSQL post differs from source: " + slug);
        }
      }
    }
    for (const { id, expires } of sessions) {
      await client.query("INSERT INTO zetto_sessions (id, expires) VALUES ($1, $2) ON CONFLICT (id) DO NOTHING", [id, expires]);
    }
    await client.query("COMMIT");
    console.log({ posts: posts.length, inserted, sessions: sessions.length });
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
} catch (error) {
  console.error("Migration failed:", error.code ?? error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
