import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

// ───────────────────────────────────────────────────────────────
// LAZY database connection.
// Nothing is created or validated at import time.
// The pool + drizzle instance are only built the first time
// getDb() is called (i.e. inside an API route handler).
// This means pages that never touch the DB will never throw,
// even if DATABASE_URL is missing.
// ───────────────────────────────────────────────────────────────

const globalForDb = globalThis as typeof globalThis & {
  __pool?: Pool;
  __db?: NodePgDatabase;
};

function getPool(): Pool {
  if (globalForDb.__pool) return globalForDb.__pool;

  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "\n\n" +
      "╔══════════════════════════════════════════════════════════════╗\n" +
      "║  DATABASE_URL is not configured!                           ║\n" +
      "║                                                            ║\n" +
      "║  To fix this:                                              ║\n" +
      "║  1. Create a .env file in your project root                ║\n" +
      "║  2. Add this line inside:                                  ║\n" +
      "║     DATABASE_URL=postgresql://postgres:postgres@           ║\n" +
      "║     localhost:5432/breakup_recovery_db                     ║\n" +
      "║  3. Make sure PostgreSQL is running                        ║\n" +
      "║  4. Create the database:                                   ║\n" +
      "║     psql -U postgres -c \"CREATE DATABASE                   ║\n" +
      "║     breakup_recovery_db;\"                                  ║\n" +
      "║  5. Push the schema: npx drizzle-kit push                  ║\n" +
      "║  6. Restart: npm run dev                                   ║\n" +
      "╚══════════════════════════════════════════════════════════════╝\n"
    );
  }

  const pool = new Pool({ connectionString: url });
  if (process.env.NODE_ENV !== "production") {
    globalForDb.__pool = pool;
  }
  return pool;
}

function getDb(): NodePgDatabase {
  if (globalForDb.__db) return globalForDb.__db;
  const instance = drizzle(getPool());
  if (process.env.NODE_ENV !== "production") {
    globalForDb.__db = instance;
  }
  return instance;
}

// Re-export a lazy proxy so that `import { db } from "@/db"` never
// evaluates the connection string at import time — only when a
// property like db.select / db.insert is actually accessed.
export const db: NodePgDatabase = new Proxy({} as NodePgDatabase, {
  get(_target, prop, receiver) {
    const real = getDb();
    const val = Reflect.get(real, prop, receiver);
    if (typeof val === "function") {
      return val.bind(real);
    }
    return val;
  },
});

export const pool = new Proxy({} as Pool, {
  get(_target, prop, receiver) {
    const real = getPool();
    const val = Reflect.get(real, prop, receiver);
    if (typeof val === "function") {
      return val.bind(real);
    }
    return val;
  },
});
