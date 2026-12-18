import express from "express";
import { create, list } from "./category.controller";
import { authenticate } from "../../common/middleware/auth.middleware";

const router = express.Router();

router.post("/", authenticate, create);
router.get("/", authenticate, list);

export default router;
