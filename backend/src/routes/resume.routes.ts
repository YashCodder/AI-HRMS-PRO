import { Router } from "express";

import {
  analyzeResumeController,
  getAnalyses,
} from "../controllers/resume.controller";

import { upload }
from "../middleware/upload.middleware";

import { protect }
from "../middleware/auth.middleware";

const router = Router();

router.post(
  "/analyze",
  protect,
  upload.single("resume"),
  analyzeResumeController
);

router.get(
  "/analyses",
  protect,
  getAnalyses
);

export default router;