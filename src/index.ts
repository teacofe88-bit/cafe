import "reflect-metadata";
import "dotenv/config";
import express from "express";
import cors from "cors";
import { ensureDbConnected } from "../data-source";
import authRoutes from "./modules/auth/auth.routes";
import adminRoutes from "./modules/admin/admin.routes";
import categoryRoutes from "./modules/category/category.routes";
import transactionRoutes from "./modules/transaction/transaction.routes";

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (_req, res) => {
  res.json({ status: "ok" });
});

// Ensure TypeORM is initialized before handling any API route on serverless cold starts
app.use(async (_req, res, next) => {
  try {
    await ensureDbConnected();
    next();
  } catch (error) {
    console.error("Database connection error:", error);
    res.status(500).json({ message: "Database connection failed" });
  }
});

app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);
app.use("/category", categoryRoutes);
app.use("/transaction", transactionRoutes);

const PORT = Number(process.env.PORT) || 5000;

if (!process.env.VERCEL) {
  ensureDbConnected()
    .then(() => {
      console.log("DB Connected ✅");

      app.listen(PORT, () => {
        console.log(`Server running 🚀 :${PORT}`);
      });
    })
    .catch((error) => {
      console.error("Failed to start server:", error);
      process.exit(1);
    });
}

export { app };
export default app;