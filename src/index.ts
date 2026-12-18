import "reflect-metadata";
import "dotenv/config";
import express from "express";
import cors from "cors";
import { AppDataSource } from "../data-source";
import authRoutes from "./modules/auth/auth.routes";
import adminRoutes from "./modules/admin/admin.routes";
import categoryRoutes from "./modules/category/category.routes";
import transactionRoutes from "./modules/transaction/transaction.routes";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/category", categoryRoutes);
app.use("/transaction", transactionRoutes);

AppDataSource.initialize().then(() => {
  console.log("DB Connected ✅");

  app.listen(5000, () => {
    console.log("Server running 🚀 :5000");
  });
});