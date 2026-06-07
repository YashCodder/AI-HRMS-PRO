import prisma from "../config/prisma";

export const saveResumeAnalysis =
  async (
    data: any
  ) => {
    return await prisma.resumeAnalysis.create({
      data,
    });
  };

export const getAllAnalyses =
  async () => {
    return await prisma.resumeAnalysis.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  };