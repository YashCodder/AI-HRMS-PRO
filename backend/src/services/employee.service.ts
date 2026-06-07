import prisma from "../config/prisma";

export const createEmployee = async (
  data: {
    employeeCode: string;
    userId: string;
    departmentId: string;
    designation: string;
    salary: number;
    joinDate: Date;
  }
) => {
  return await prisma.employee.create({
    data,
    include: {
      user: true,
      department: true,
    },
  });
};

export const getEmployees = async () => {
  return await prisma.employee.findMany({
    include: {
      user: {
        select: {
          id: true,
          fullName: true,
          email: true,
          role: true,
          createdAt: true
        }
      },
      department: true,
    },
  });
};