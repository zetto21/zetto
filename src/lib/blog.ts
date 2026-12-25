import "server-only";
import { type RowDataPacket, type ResultSetHeader } from "mysql2/promise";
import { createBlogPool, initialize } from "../../scripts/mysql-schema.mjs";
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { articles, type Article } from "@/data/writing";

export type Post = Article & { published: boolean; version: number };

let database: DatabaseSync | undefined;

function sqlite() {
  if (database) return database;
  const dir = process.env.BLOG_DATA_DIR || join(process.cwd(), ".blog");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  const store = new DatabaseSync(join(dir, "blog.sqlite"));
  store.exec(`
    PRAGMA busy_timeout=5000;
    CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, expires INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS posts (
      slug TEXT PRIMARY KEY, article TEXT NOT NULL, published INTEGER NOT NULL,
      version INTEGER NOT NULL DEFAULT 1
    );
    BEGIN IMMEDIATE;
  `);
  if (!store.prepare("PRAGMA user_version").get()?.user_version) {
    const add = store.prepare("INSERT INTO posts (slug,article,published) VALUES (?,?,1)");
    for (const article of [...articles].reverse()) add.run(article.slug, JSON.stringify(article));
    store.exec("PRAGMA user_version=1");
  }
  store.exec("COMMIT");
  database = store;
  return store;
}

type Row = Record<string, unknown>;
let pool: ReturnType<typeof createBlogPool> | undefined;
let ready: Promise<void> | undefined;

async function mysql() {
  pool ??= createBlogPool(process.env.DATABASE_URL!);
  ready ??= initialize(pool).catch(error => {
    ready = undefined;
    throw error;
  });
  await ready;
  return pool;
}

export async function readRows(sql: string, ...params: (string | number)[]): Promise<Row[]> {
  if (!process.env.DATABASE_URL || process.env.BLOG_STORAGE === "sqlite") return sqlite().prepare(sql).all(...params);
  const [rows] = await (await mysql()).execute<RowDataPacket[]>(mysqlSql(sql), params);
  return rows;
}

export async function writeRows(sql: string, ...params: (string | number)[]) {
  if (!process.env.DATABASE_URL || process.env.BLOG_STORAGE === "sqlite") return Number(sqlite().prepare(sql).run(...params).changes);
  const [result] = await (await mysql()).execute<ResultSetHeader>(mysqlSql(sql), params);
  return result.affectedRows;
}

function mysqlSql(sql: string) {
  return sql.replace(/\b(posts|sessions|rowid)\b/g, name => name === "rowid" ? "sequence" : "zetto_" + name);
}

export async function listPosts(includeDrafts = false): Promise<Post[]> {
  const rows = await readRows(`SELECT * FROM posts WHERE published=1 OR ?=1
    ORDER BY json_extract(article,'$.date') DESC, rowid DESC`, Number(includeDrafts));
  return rows.map(row => ({
    ...JSON.parse(String(row.article)),
    published: Boolean(row.published),
    version: Number(row.version),
  }));
}
