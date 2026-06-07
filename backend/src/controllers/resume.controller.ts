import { Request, Response } from "express";
import fs from "fs";
const pdfParse = require("pdf-parse");

import { analyzeResume } from "../ai/resumeScreening";
import {
  saveResumeAnalysis,
  getAllAnalyses,
} from "../services/resume.service";

export const analyzeResumeController = async (
  req: Request,
  res: Response
) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Resume PDF is required",
      });
    }

    const {
      candidateName,
      candidateEmail,
      jobTitle,
      jobDescription,
    } = req.body;

    const pdfBuffer = fs.readFileSync(
      req.file.path
    );

    const pdfData = await pdfParse(pdfBuffer);

    const resumeText = pdfData.text;

    const aiResult = await analyzeResume(
      resumeText,
      jobDescription
    );

    const cleanedResult = aiResult
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsedResult =
      JSON.parse(cleanedResult);

    const analysis =
      await saveResumeAnalysis({
        candidateName,
        candidateEmail,
        jobTitle,

        score: parsedResult.score,

        strengths:
          parsedResult.strengths,

        weaknesses:
          parsedResult.weaknesses,

        recommendation:
          parsedResult.recommendation,

        resumeText,
      });

    res.status(201).json({
      success: true,
      analysis,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAnalyses = async (
  req: Request,
  res: Response
) => {
  try {
    const analyses =
      await getAllAnalyses();

    res.status(200).json({
      success: true,
      analyses,
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};