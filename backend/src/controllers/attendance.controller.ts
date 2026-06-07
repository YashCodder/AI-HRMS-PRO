import { Request, Response } from "express";
import {
  markAttendance,
  getAttendance,
} from "../services/attendance.service";

export const create = async (
  req: Request,
  res: Response
) => {
  try {
    const { employeeId } = req.body;

    const attendance =
      await markAttendance(employeeId);

    res.status(201).json({
      success: true,
      attendance,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAll = async (
  req: Request,
  res: Response
) => {
  try {
    const attendance =
      await getAttendance();

    res.status(200).json({
      success: true,
      attendance,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};