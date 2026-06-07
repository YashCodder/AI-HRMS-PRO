import { Request, Response } from "express";
import {
  registerUser,
  loginUser,
} from "../services/auth.service";
import { AuthRequest } from "../middleware/auth.middleware";

export const register = async (
  req: Request,
  res: Response
) => {
  try {
    const { fullName, email, password, role } = req.body;

    const user = await registerUser(
      fullName,
      email,
      password,
      role
    );

    res.status(201).json({
      success: true,
      user,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const login = async (
  req: Request,
  res: Response
) => {
  try {
    const { email, password } = req.body;

    const data = await loginUser(
      email,
      password
    );

    res.status(200).json({
      success: true,
      ...data,
    });
  } catch (error: any) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const me = async (
  req: AuthRequest,
  res: Response
) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
};