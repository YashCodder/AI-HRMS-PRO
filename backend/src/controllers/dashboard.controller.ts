import { Request, Response } from "express";
import { getDashboardStats }
from "../services/dashboard.service";

export const getStats = async (
  req: Request,
  res: Response
) => {
  try {
    const stats =
      await getDashboardStats();

    res.status(200).json({
      success: true,
      stats
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};