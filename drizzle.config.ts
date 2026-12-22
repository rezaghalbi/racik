import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'postgresql',
  out: './drizzle',
  schema: './apps/api/src/db/schema.ts',
  dbCredentials: {
    url: process.env.DATABASE_URL ?? 'postgresql://racik:racik@localhost:5432/racik',
  },
});
