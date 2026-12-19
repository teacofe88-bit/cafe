import express from "express";
import { login, register, listUsers, updateStatus, dashboard } from "./admin.controller";
import { isAdmin } from "../../common/middleware/auth.middleware";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

// Protected routes
router.get("/dashboard", isAdmin, dashboard);
router.get("/users", isAdmin, listUsers);
router.patch("/users/:id/status", isAdmin, updateStatus);

export default router;