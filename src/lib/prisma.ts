import "dotenv/config";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "../generated/prisma/client";

// Prisma 7 requires a driver adapter: it connects to SQLite through better-sqlite3
const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./db.sqlite",
});

const prisma = new PrismaClient({ adapter });

export default prisma;
