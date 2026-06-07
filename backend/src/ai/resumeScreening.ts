import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.GEMINI_API_KEY as string
);

export const analyzeResume = async (
  resumeText: string,
  jobDescription: string
) => {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
You are an expert HR recruiter.

Job Description:
${jobDescription}

Resume:
${resumeText}

Return ONLY valid JSON.

{
  "score": 0,
  "strengths": "",
  "weaknesses": "",
  "recommendation": "SHORTLIST or REJECT"
}
`;

  const result = await model.generateContent(
    prompt
  );

  return result.response.text();
};