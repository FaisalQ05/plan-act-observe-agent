import { z } from "zod";
import dotenv from "dotenv";
import path from "path";
// 1. Load base env first
dotenv.config({
  path: path.resolve(process.cwd(), ".env"),
});

// 2. Override with local env
dotenv.config({
  path: path.resolve(process.cwd(), ".env.local"),
  override: true,
});

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  PORT: z.string().default("3000"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),
  GROQAI_API_KEY: z.string().min(1, "OPENAI_API_KEY is required"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables:", parsed.error.format());
  process.exit(1);
}

export const env = parsed.data;
