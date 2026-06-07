import prisma from "../config/prisma";

export const markAttendance = async (
  employeeId: string
) => {
  return await prisma.attendance.create({
    data: {
      employeeId,
      date: new Date(),
      checkIn: new Date(),
      status: "PRESENT",
    },
  });
};

export const getAttendance = async () => {
  return await prisma.attendance.findMany({
    include: {
      employee: {
        include: {
          user: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });
};