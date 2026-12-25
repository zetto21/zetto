import "server-only";
import { createPostgresPool, initializePostgres } from "../../scripts/postgres-schema.mjs";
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
let pool: ReturnType<typeof createPostgresPool> | undefined;
let ready: Promise<void> | undefined;

function postgresUrl() {
  return process.env.BLOG_STORAGE === "sqlite" ? undefined : process.env.DATABASE_URL;
}

async function postgres(url: string) {
  pool ??= createPostgresPool(url);
  ready ??= initializePostgres(pool).catch(error => {
    ready = undefined;
    throw error;
  });
  await ready;
  return pool;
}

export async function readRows(sql: string, ...params: (string | number)[]): Promise<Row[]> {
  const url = postgresUrl();
  if (!url) return sqlite().prepare(sql).all(...params);
  const { rows } = await (await postgres(url)).query<Row>(postgresSql(sql), params);
  return rows;
}

export async function writeRows(sql: string, ...params: (string | number)[]) {
  const url = postgresUrl();
  if (!url) return Number(sqlite().prepare(sql).run(...params).changes);
  const { rowCount } = await (await postgres(url)).query(postgresSql(sql), params);
  return rowCount ?? 0;
}

function postgresSql(sql: string) {
  let index = 0;
  return sql
    .replace(/\b(posts|sessions)\b/g, name => "zetto_" + name)
    .replace(/\?/g, () => `$${++index}`);
}

export async function listPosts(includeDrafts = false): Promise<Post[]> {
  const order = postgresUrl()
    ? "(article::json ->> 'date') DESC NULLS LAST, sequence DESC"
    : "json_extract(article,'$.date') DESC, rowid DESC";
  const rows = await readRows(`SELECT * FROM posts WHERE published=1 OR ?=1
    ORDER BY ${order}`, Number(includeDrafts));
  return rows.map(row => ({
    ...JSON.parse(String(row.article)),
    published: Boolean(row.published),
    version: Number(row.version),
  }));
}
