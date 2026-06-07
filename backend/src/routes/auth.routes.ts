import { Router } from "express";
import {
  register,
  login,
  me,
} from "../controllers/auth.controller";
import { protect } from "../middleware/auth.middleware";
import { authorize } from "../middleware/role.middleware";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", protect, me);
router.get("/admin",protect,authorize("ADMIN"),(req,res) =>{
    res.json({
        success:true,
        message:"Welcome Admin",
    });
});

export default router;