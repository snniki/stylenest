import { defineConfig } from "drizzle-kit";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  schema: "./models/schema.js",
  out: "./drizzle",
  dialect: "postgresql",   // ✅ IMPORTANT (not driver)
  dbCredentials: {
    url: process.env.DATABASE_URL, // ✅ use url not connectionString
  },
});