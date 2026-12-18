import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";
import { User } from "./src/modules/user/user.entity";
import { Admin } from "./src/modules/admin/admin.entity";
import { Category } from "./src/modules/category/category.entity";
import { Transaction } from "./src/modules/transaction/transaction.entity";
export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USERNAME || "postgres",
  password: process.env.DB_PASSWORD || "yourpassword",
  database: process.env.DB_NAME || "cafe_db",

  synchronize: false,
  //logging: true,

  entities: [User, Admin, Category, Transaction],
  migrations: ["migration/*.ts"],
});