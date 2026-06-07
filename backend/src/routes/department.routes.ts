import { Router } from "express";
import {
  create,
  getAll,
} from "../controllers/department.controller";

import { protect } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = Router();

router.post(
  "/",
  protect,
  authorize("ADMIN"),
  create
);

router.get(
  "/",
  protect,
  getAll
);

export default router;