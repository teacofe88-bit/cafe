import { Request, Response } from "express";
import * as service from "./admin.service";

export const register = async (req: Request, res: Response) => {
  try {
    const admin = await service.createAdmin(req.body);
    res.json({ message: "Admin created", admin });
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const data = await service.loginAdmin(
      req.body.phone,
      req.body.password
    );

    res.json(data);
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};

export const listUsers = async (req: Request, res: Response) => {
  try {
    const users = await service.getAllUsers();
    res.json(users);
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};

export const updateStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const user = await service.updateUserStatus(Number(id), status);
    res.json({ message: `User status updated to ${status}`, user });
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};

export const dashboard = async (_req: Request, res: Response) => {
  try {
    const stats = await service.getDashboardStats();
    res.json(stats);
  } catch (e: any) {
    res.status(400).json({ message: e.message });
  }
};