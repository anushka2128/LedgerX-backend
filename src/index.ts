import { prisma } from "./prisma";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.routes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);

app.get("/", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json({
    message: "API is running 🚀",
    users,
    
  });
});

// app.get("/create-user", async (req, res) => {
//   const user = await prisma.user.create({
//     data: {
//       mobile: "9999999999",
//       role: "CLIENT",
//       name: "Test User",
//     },
//   });

//   res.json(user);
// });


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
