import "dotenv/config";
import { defineConfig, env } from "prisma/config";

// Prisma 7: the datasource URL and the seed command live here, not in schema.prisma
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "ts-node scripts/seed.ts",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
