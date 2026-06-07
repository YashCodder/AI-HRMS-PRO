import { Request, Response } from "express";
import {
  createLeaveRequest,
  getLeaveRequests
} from "../services/leave.service";

export const create = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      employeeId,
      startDate,
      endDate,
      reason
    } = req.body;

    const leave =
      await createLeaveRequest(
        employeeId,
        new Date(startDate),
        new Date(endDate),
        reason
      );

    res.status(201).json({
      success: true,
      leave
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

export const getAll = async (
  req: Request,
  res: Response
) => {
  try {
    const leaves =
      await getLeaveRequests();

    res.status(200).json({
      success: true,
      leaves
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};