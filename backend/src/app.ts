import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
import departmentRoutes from "./routes/department.routes";
import employeeRoutes from "./routes/employee.routes";
import attendanceRoutes from "./routes/attendance.routes";
import leaveRoutes from "./routes/leave.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import aiRoutes from "./routes/ai.routes";
import resumeRoutes from "./routes/resume.routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use(
  "/api/departments",
  departmentRoutes
);

app.use(
  "/api/employees",
  employeeRoutes
);

app.use(
    "/api/attendance",
    attendanceRoutes
);

app.use(
    "/api/leaves",
    leaveRoutes
)

app.use(
    "/api/dashboard",
    dashboardRoutes
)

app.use("/api/ai",aiRoutes);

app.use(
    "/api/resumes",
    resumeRoutes
);

app.get("/", (req, res) => {
  res.send("AI HRMS Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});