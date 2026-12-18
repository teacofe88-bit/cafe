import { AppDataSource } from "../../../data-source";
import { User } from "../user/user.entity";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { Not, IsNull } from "typeorm";

const repo = AppDataSource.getRepository(User);

export const registerUser = async (data: any) => {
  const existing = await repo.findOne({ where: { phone: data.phone } });

  if (existing) throw new Error("User already exists");

  const hashed = await bcrypt.hash(data.password, 10);

  const user = repo.create({
    ...data,
    password: hashed,
  });

  return await repo.save(user);
};

export const loginUser = async (phone: string, password: string) => {
  const user = await repo.findOne({ where: { phone } });

  if (!user) throw new Error("User not found");

  const match = await bcrypt.compare(password, user.password);

  if (!match) throw new Error("Invalid password");

  if (user.status !== "APPROVED") {
    throw new Error("Wait for admin approval");
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || "tempkey",
    { expiresIn: "1d" }
  );

  return { token, user };
};

export const getUserById = async (id: number) => {
  const user = await repo.findOne({ where: { id } });
  if (!user) throw new Error("User not found");
  return user;
};

export const updateFcmToken = async (userId: number, fcmToken: string) => {
  const user = await repo.findOne({ where: { id: userId } });
  if (!user) throw new Error("User not found");

  user.fcmToken = fcmToken;
  return await repo.save(user);
};

export const getLatestUserWithFcmToken = async () => {
  return await repo.findOne({
    where: { fcmToken: Not(IsNull()) },
    order: { id: "DESC" },
  });
};

export const getAllUsersWithFcmToken = async () => {
  return await repo.find({
    where: { fcmToken: Not(IsNull()) },
  });
};