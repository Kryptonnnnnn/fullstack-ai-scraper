import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { router as taskRoutes } from "./routes/tasks";

dotenv.config();

const app = express();

app.use(cors({
  origin: "http://localhost:3000"
}));
app.use(express.json());

app.use("/tasks", taskRoutes);

app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
});
