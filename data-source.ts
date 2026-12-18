import "reflect-metadata";
import "dotenv/config";
import path from "path";
import { DataSource } from "typeorm";
import { User } from "./src/modules/user/user.entity";
import { Admin } from "./src/modules/admin/admin.entity";
import { Category } from "./src/modules/category/category.entity";
import { Transaction } from "./src/modules/transaction/transaction.entity";

const databaseUrl = process.env.DATABASE_URL || process.env.POSTGRES_URL;

if (process.env.VERCEL && !databaseUrl && !process.env.DB_HOST) {
  throw new Error(
    "Missing DATABASE_URL (or POSTGRES_URL) environment variable in Vercel."
  );
}

const useSsl =
  process.env.DB_SSL === "true" ||
  (Boolean(databaseUrl) && process.env.DB_SSL !== "false");

export const AppDataSource = new DataSource({
  type: "postgres",
  ...(databaseUrl
    ? { url: databaseUrl }
    : {
        host: process.env.DB_HOST || "localhost",
        port: Number(process.env.DB_PORT) || 5432,
        username: process.env.DB_USERNAME || "postgres",
        password: process.env.DB_PASSWORD || "yourpassword",
        database: process.env.DB_NAME || "cafe_db",
      }),
  ssl: useSsl ? { rejectUnauthorized: false } : false,

  synchronize: false,
  //logging: true,

  entities: [User, Admin, Category, Transaction],
  migrations: [path.join(__dirname, "migration/*.{ts,js}")],
});

let initPromise: Promise<DataSource> | null = null;

/**
 * Ensures the TypeORM DataSource is initialized once across serverless invocations.
 */
export const ensureDbConnected = async (): Promise<DataSource> => {
  if (AppDataSource.isInitialized) {
    return AppDataSource;
  }

  if (!initPromise) {
    initPromise = AppDataSource.initialize().catch((error) => {
      initPromise = null;
      throw error;
    });
  }

  return initPromise;
};