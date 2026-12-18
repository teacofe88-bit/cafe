import express from "express";
import { register, login, profile, updateFcmToken, sendTestNotification } from "./auth.controller";
import { authenticate } from "../../common/middleware/auth.middleware";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/profile", authenticate, profile);
router.post("/fcm-token", authenticate, updateFcmToken);
router.post("/test-notification", sendTestNotification);
router.get("/test-notification", sendTestNotification);

export default router;