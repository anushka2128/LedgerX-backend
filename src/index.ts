import { prisma } from "./prisma";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";
import userRoutes from "./routes/user.routes";
import documentRoutes from "./routes/document.routes";

dotenv.config();

const app = express();   // ✅ CREATE APP FIRST

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/documents", documentRoutes);   // ✅ NOW it is correct

app.get("/", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json({
    message: "API is running 🚀",
    users,
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
