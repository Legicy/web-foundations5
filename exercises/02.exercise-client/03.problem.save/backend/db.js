import { Database } from "bun:sqlite";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const projectRoot = dirname(import.meta.dir);
const dbPath = process.env.DB_PATH ?? join(projectRoot, "data", "demo.sqlite");

mkdirSync(dirname(dbPath), { recursive: true });
export const db = new Database(dbPath, { create: true });

db.run(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    email TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    avatar_url TEXT
  )
`);

export function getUserByUsername(username) {
  return db
    .query("SELECT id, username, email, password_hash, avatar_url FROM users WHERE username = ?")
    .get(username);
}

export function createUser(username, email, passwordHash, avatarUrl = null) {
  db.query(
    "INSERT INTO users (username, email, password_hash, avatar_url) VALUES (?, ?, ?, ?)"
  ).run(username, email, passwordHash, avatarUrl);
}
