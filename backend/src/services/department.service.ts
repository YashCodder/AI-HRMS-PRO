import prisma from "../config/prisma";

export const createDepartment = async (
  name: string,
  description?: string
) => {
  return await prisma.department.create({
    data: {
      name,
      description,
    },
  });
};

export const getDepartments = async () => {
  return await prisma.department.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
};