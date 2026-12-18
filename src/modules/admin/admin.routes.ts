import express from "express";
import { login, register, listUsers, updateStatus } from "./admin.controller";
import { isAdmin } from "../../common/middleware/auth.middleware";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Protected routes
router.get("/users", isAdmin, listUsers);
router.patch("/users/:id/status", isAdmin, updateStatus);

export default router;