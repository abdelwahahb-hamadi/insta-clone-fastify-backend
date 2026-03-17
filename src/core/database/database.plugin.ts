import type { FastifyInstance } from "fastify"
import fp from "fastify-plugin"
import Database from "better-sqlite3"
import {
  createTransactionHelpers,
  type TransactionHelpers,
} from "./database.transactions"

declare module "fastify" {
  interface FastifyInstance {
    db: Database.Database
    transactions: TransactionHelpers
  }
}

async function databasePluginHelper(fastify: FastifyInstance) {
  const db = new Database("./database.db")

  fastify.log.info("SQLite database connection established.")

  db.exec(`
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      img_url TEXT NOT NULL,
      caption TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)

  db.exec(`
    CREATE TABLE IF NOT EXISTS tagged_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      img_url TEXT NOT NULL,
      caption TEXT,
      tagged_by TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
  `)

  const taggedCount = db
    .prepare("SELECT COUNT(*) as count FROM tagged_posts")
    .get() as { count: number }

  if (taggedCount.count === 0) {
    db.exec(`
      INSERT INTO tagged_posts (img_url, caption, tagged_by) VALUES
      ('https://images.unsplash.com/photo-1518791841217-8f162f1e1131', 'Tagged post 1', 'john_doe'),
      ('https://images.unsplash.com/photo-1518791841217-8f162f1e1131', 'Tagged post 2', 'jane_doe');
    `)
  }

  const transactions = createTransactionHelpers(db)

  fastify.decorate("db", db)
  fastify.decorate("transactions", transactions)

  fastify.addHook("onClose", (instance, done) => {
    instance.db.close()
    instance.log.info("SQLite database connection closed.")
    done()
  })
}

const databasePlugin = fp(databasePluginHelper)

export { databasePlugin }