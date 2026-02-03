import express from "express";
import {
  createManhwa,
  getManhwas,
  deleteManhwa,
  uploadCover,
} from "../controllers/manhwa.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

router.get("/", getManhwas);
router.post("/", authMiddleware, createManhwa);
router.delete("/:id", authMiddleware, deleteManhwa);

router.post("/:id/cover", authMiddleware, upload.single("cover"), uploadCover);

export default router;