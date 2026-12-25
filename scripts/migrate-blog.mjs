import { DatabaseSync } from "node:sqlite";
import { resolve } from "node:path";
import { createBlogPool, initialize } from "./mysql-schema.mjs";

const source = new DatabaseSync(process.argv[2] ?? resolve(".blog/blog.sqlite"), { readOnly: true });
const rows = source.prepare("SELECT slug,article,published,version FROM posts ORDER BY rowid").all();
source.close();
if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");
const pool = createBlogPool(process.env.DATABASE_URL);
try {
  await initialize(pool);
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    let inserted = 0;
    for (const row of rows) {
      const [existing] = await conn.execute("SELECT article,published,version FROM zetto_posts WHERE slug=? FOR UPDATE", [row.slug]);
      if (existing.length) {
        const current = existing[0];
        if (current.article !== row.article || current.published !== row.published || current.version !== row.version) {
          throw new Error("Existing MySQL post differs from SQLite: " + row.slug);
        }
        continue;
      }
      await conn.execute("INSERT INTO zetto_posts (slug,article,published,version) VALUES (?,?,?,?)", [row.slug,row.article,row.published,row.version]);
      inserted++;
    }
    await conn.commit();
    console.log({ source: rows.length, inserted, alreadyPresent: rows.length - inserted });
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }
} catch (error) {
  console.error("Migration failed:", error.code ?? error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
