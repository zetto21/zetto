import { createPool } from "mysql2/promise";

export function createBlogPool(url) {
  const ca = process.env.MYSQL_SSL_CA?.replaceAll("\\n", "\n");
  return createPool({ uri: url, ssl: { ca, rejectUnauthorized: true, verifyIdentity: true }, connectTimeout: 5000 });
}

export async function initialize(pool) {
  await pool.query(`CREATE TABLE IF NOT EXISTS zetto_posts (
    slug VARCHAR(191) PRIMARY KEY, article LONGTEXT NOT NULL,
    published TINYINT NOT NULL, version INT NOT NULL DEFAULT 1,
    sequence BIGINT NOT NULL AUTO_INCREMENT UNIQUE
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
  await pool.query(`CREATE TABLE IF NOT EXISTS zetto_sessions (
    id VARCHAR(64) PRIMARY KEY, expires BIGINT NOT NULL
  ) ENGINE=InnoDB`);
}
