import { AppDataSource } from "../../../data-source";
import { Admin } from "./admin.entity";
import { User } from "../user/user.entity";
import { Category } from "../category/category.entity";
import { Transaction } from "../transaction/transaction.entity";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendPushNotification } from "../../common/services/firebase.service";

const repo = AppDataSource.getRepository(Admin);
const userRepo = AppDataSource.getRepository(User);
const categoryRepo = AppDataSource.getRepository(Category);
const transactionRepo = AppDataSource.getRepository(Transaction);

export const createAdmin = async (data: any) => {
  const hashed = await bcrypt.hash(data.password, 10);

  const admin = repo.create({
    ...data,
    password: hashed,
  });

  return await repo.save(admin);
};

export const loginAdmin = async (phone: string, password: string) => {
  const admin = await repo.findOne({ where: { phone } });

  if (!admin) throw new Error("Admin not found");

  const match = await bcrypt.compare(password, admin.password);

  if (!match) throw new Error("Invalid password");

  const token = jwt.sign(
    { id: admin.id, role: "admin" },
    process.env.JWT_SECRET || "tempkey",
    { expiresIn: "1d" }
  );

  return { token, admin };
};

export const getAllUsers = async () => {
  return await userRepo.find({
    order: { id: "DESC" },
  });
};

export const updateUserStatus = async (id: number, status: string) => {
  const user = await userRepo.findOne({ where: { id } });
  if (!user) throw new Error("User not found");

  user.status = status;
  const updatedUser = await userRepo.save(user);

  if (status === "APPROVED" && updatedUser.fcmToken) {
    sendPushNotification(
      updatedUser.fcmToken,
      "Account Approved!",
      "Your cafe agent account has been approved by the administrator. You can now log in."
    ).catch((err) => console.error("Push notification failed to send:", err));
  }

  return updatedUser;
};

/**
 * Returns aggregate metrics for the admin dashboard.
 */
export const getDashboardStats = async () => {
  const startOfDay = new Date();
  startOfDay.setUTCHours(0, 0, 0, 0);

  const endOfDay = new Date();
  endOfDay.setUTCHours(23, 59, 59, 999);

  const [
    totalUsers,
    pendingUsers,
    approvedUsers,
    rejectedUsers,
    totalCategories,
    txAgg,
    todayTxAgg,
    recentUsers,
  ] = await Promise.all([
    userRepo.count(),
    userRepo.count({ where: { status: "pending" } }),
    userRepo.count({ where: { status: "APPROVED" } }),
    userRepo.count({ where: { status: "REJECTED" } }),
    categoryRepo.count(),
    transactionRepo
      .createQueryBuilder("t")
      .select("COUNT(t.id)", "count")
      .addSelect("COALESCE(SUM(t.totalAmount), 0)", "revenue")
      .addSelect("COALESCE(SUM(t.totalCount), 0)", "itemsSold")
      .getRawOne(),
    transactionRepo
      .createQueryBuilder("t")
      .select("COUNT(t.id)", "count")
      .addSelect("COALESCE(SUM(t.totalAmount), 0)", "revenue")
      .where("t.date BETWEEN :start AND :end", {
        start: startOfDay,
        end: endOfDay,
      })
      .getRawOne(),
    userRepo.find({
      select: ["id", "name", "phone", "agentCode", "shopName", "status", "role"],
      order: { id: "DESC" },
      take: 5,
    }),
  ]);

  return {
    users: {
      total: totalUsers,
      pending: pendingUsers,
      approved: approvedUsers,
      rejected: rejectedUsers,
    },
    categories: {
      total: totalCategories,
    },
    transactions: {
      total: Number(txAgg?.count || 0),
      totalRevenue: Number(txAgg?.revenue || 0),
      totalItemsSold: Number(txAgg?.itemsSold || 0),
      todayCount: Number(todayTxAgg?.count || 0),
      todayRevenue: Number(todayTxAgg?.revenue || 0),
    },
    recentUsers,
  };
};