import express from "express";
import { add, list, summary } from "./transaction.controller";
import { authenticate } from "../../common/middleware/auth.middleware";

const router = express.Router();

router.post("/", authenticate, add);
router.get("/", authenticate, list);
router.get("/summary", authenticate, summary);

export default router;
