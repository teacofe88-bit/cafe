import { AppDataSource } from "../../../data-source";
import { Transaction } from "./transaction.entity";
import { Between } from "typeorm";

const repo = AppDataSource.getRepository(Transaction);

export const createTransaction = async (data: any) => {
  const transaction = repo.create(data);
  return await repo.save(transaction);
};

export const getTransactions = async (userId: number) => {
  return await repo.find({
    where: { userId },
    order: { date: "DESC" },
  });
};

export const getDailySummary = async (userId: number, dateStr?: string) => {
  const date = dateStr ? new Date(dateStr) : new Date();
  
  // Set to start of the day (00:00:00)
  const start = new Date(date);
  start.setUTCHours(0, 0, 0, 0);
  
  // Set to end of the day (23:59:59)
  const end = new Date(date);
  end.setUTCHours(23, 59, 59, 999);

  const transactions = await repo.find({
    where: {
      userId,
      date: Between(start, end),
    },
  });

  const totalAmount = transactions.reduce((sum, t) => sum + t.totalAmount, 0);
  const count = transactions.length; // Each transaction counts as 1

  return { count, totalAmount };
};
