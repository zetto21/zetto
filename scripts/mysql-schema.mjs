import { createPool } from "mysql2/promise";

export function createBlogPool(url) {
  const ca = process.env.MYSQL_SSL_CA?.replaceAll("\\n", "\n");
  return createPool({ uri: url, ssl: { ca, rejectUnauthorized: true, verifyIdentity: true }, connectTimeout: 5000 });
}
