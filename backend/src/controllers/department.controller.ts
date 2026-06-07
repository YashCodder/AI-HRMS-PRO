import { Request, Response } from "express";
import {
  createDepartment,
  getDepartments,
} from "../services/department.service";

export const create = async (
  req: Request,
  res: Response
) => {
  try {
    const { name, description } = req.body;

    const department = await createDepartment(
      name,
      description
    );

    res.status(201).json({
      success: true,
      department,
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
    const departments =
      await getDepartments();

    res.status(200).json({
      success: true,
      departments,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};