import prisma from "../config/prisma";

export const getDashboardStats = async () => {
  const totalEmployees =
    await prisma.employee.count();

  const totalDepartments =
    await prisma.department.count();

  const pendingLeaves =
    await prisma.leaveRequest.count({
      where: {
        status: "PENDING"
      }
    });

  const attendanceToday =
    await prisma.attendance.count({
      where: {
        status: "PRESENT"
      }
    });

  return {
    totalEmployees,
    totalDepartments,
    pendingLeaves,
    attendanceToday
  };
};