import "dotenv/config";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { PrismaClient } from "../generated/prisma/client";

// Prisma 7 requires a driver adapter. libSQL reads both kinds of database:
// - a local SQLite file in development: DATABASE_URL="file:./db.sqlite" (no token)
// - a Turso database once deployed: DATABASE_URL="libsql://<db>-<org>.turso.io" + TURSO_AUTH_TOKEN
const adapter = new PrismaLibSql({
  // trim(): a value pasted from a web page can carry an invisible line separator, which breaks the connection
  url: (process.env.DATABASE_URL ?? "file:./db.sqlite").trim(),
  authToken: process.env.TURSO_AUTH_TOKEN?.trim() || undefined,
});

const prisma = new PrismaClient({ adapter });

export default prisma;
