import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const isAdmin = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) throw new Error("No token provided");

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || "tempkey");

    if (decoded.role !== "admin") {
      throw new Error("Access denied: Admins only");
    }

    (req as any).user = decoded;
    next();
  } catch (e: any) {
    res.status(403).json({ message: e.message });
  }
};

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) throw new Error("No token provided");

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET || "tempkey");

    (req as any).user = decoded;
    next();
  } catch (e: any) {
    res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};
