import express from "express";
import { createChapter, getChapterDetail } from "../controllers/chapter.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

router.post("/", authMiddleware, upload.array("pages", 50), createChapter);

router.get("/:id", getChapterDetail);

export default router;