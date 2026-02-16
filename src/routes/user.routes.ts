import express from "express";
import { authMiddleware } from "../middleware/auth.middleware";
import { roleMiddleware } from "../middleware/auth.middleware";
import { prisma } from "../prisma";

const router = express.Router();

// Test route (no auth)
router.get("/test", (req, res) => {
  res.json({ message: "Route working" });
});

// Protected route
router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const userData = (req as any).user;

    const user = await prisma.user.findUnique({
      where: { id: userData.userId },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({
      message: "Profile fetched successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({ message: "Something went wrong" });
  }
});


router.get(
  "/ca-dashboard",
  authMiddleware,
  roleMiddleware(["CA"]),
  (req, res) => {
    res.json({ message: "Welcome CA 🔥" });
  }
);


export default router;
