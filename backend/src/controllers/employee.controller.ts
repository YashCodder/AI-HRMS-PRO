import { Request, Response } from "express";
import {
  createEmployee,
  getEmployees,
} from "../services/employee.service";

export const create = async (
  req: Request,
  res: Response
) => {
  try {
    const employee =
      await createEmployee(req.body);

    res.status(201).json({
      success: true,
      employee,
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
    const employees =
      await getEmployees();

    res.status(200).json({
      success: true,
      employees,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};