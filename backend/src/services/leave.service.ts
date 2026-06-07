import prisma from "../config/prisma";

export const createLeaveRequest = async (
  employeeId: string,
  startDate: Date,
  endDate: Date,
  reason: string
) => {
  return await prisma.leaveRequest.create({
    data: {
      employeeId,
      startDate,
      endDate,
      reason,
    },
  });
};

export const getLeaveRequests = async () => {
  return await prisma.leaveRequest.findMany({
    include: {
      employee: {
        include: {
          user: {
            select: {
              id: true,
              fullName: true,
              email: true,
              role: true
            }
          }
        }
      }
    },
    orderBy: {
      createdAt: "desc"
    }
  });
};