import { AppDataSource } from "../../../data-source";
import { Admin } from "./admin.entity";
import { User } from "../user/user.entity";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendPushNotification } from "../../common/services/firebase.service";

const repo = AppDataSource.getRepository(Admin);
const userRepo = AppDataSource.getRepository(User);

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