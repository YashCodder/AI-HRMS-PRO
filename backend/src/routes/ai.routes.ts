import { Router } from "express";
import { analyzeResume } from "../ai/resumeScreening";

const router = Router();

router.get("/test", async (req, res) => {
  try {
    const result = await analyzeResume(
      `
      React Developer
      Node.js
      PostgreSQL
      JWT
      Docker
      AWS
      `,
      `
      Looking for Full Stack Developer
      React
      Node.js
      PostgreSQL
      Docker
      AWS
      `
    );

    res.json({
      success: true,
      result,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

export default router;