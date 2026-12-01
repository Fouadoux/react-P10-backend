import "dotenv/config";
import { defineConfig } from "prisma/config";

// Prisma 7: the datasource URL and the seed command live here, not in schema.prisma
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "ts-node scripts/seed.ts",
  },
  datasource: {
    // Not env("DATABASE_URL"): env() throws when the variable is missing, and Vercel runs `prisma generate`
    // (postinstall) before its environment variables are needed. generate never connects to the database.
    url: process.env.DATABASE_URL ?? "file:./db.sqlite",
  },
});
