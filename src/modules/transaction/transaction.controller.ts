import { Request, Response } from "express";
import * as service from "./transaction.service";

interface AuthRequest extends Request {
  user?: any;
}

export const add = async (req: AuthRequest, res: Response) => {
  try {
    const data = await service.createTransaction({
      ...req.body,
      userId: req.user.id,
    });
    res.json(data);
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};

export const list = async (req: AuthRequest, res: Response) => {
  try {
    const data = await service.getTransactions(req.user.id);
    res.json(data);
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};

export const summary = async (req: AuthRequest, res: Response) => {
  try {
    const { date } = req.query;
    const data = await service.getDailySummary(req.user.id, date as string);
    res.json(data);
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};
