import { Request, Response } from "express";
import { createCategory, getCategories } from "./category.service";

// Define a quick interface for requests with user data
interface AuthRequest extends Request {
  user?: any;
}

export const create = async (req: AuthRequest, res: Response) => {
  try {
    const data = await createCategory({
      ...req.body,
      userId: req.user.id
    });
    res.json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};

export const list = async (req: AuthRequest, res: Response) => {
  try {
    const data = await getCategories(req.user.id);
    res.json(data);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
};