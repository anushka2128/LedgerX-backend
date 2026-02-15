import { Request, Response } from "express";
import { prisma } from "../prisma";
import { generateOTP, verifyOTP } from "../utils/otp";
import jwt from "jsonwebtoken";

export const sendOtp = async (req: Request, res: Response) => {
  const { mobile } = req.body;

  if (!mobile) {
    return res.status(400).json({ message: "Mobile number is required" });
  }

  generateOTP(mobile);

  res.json({ message: "OTP sent successfully (check console)" });
};

export const verifyOtp = async (req: Request, res: Response) => {
  const { mobile, otp, role } = req.body;

  if (!mobile || !otp || !role) {
    return res.status(400).json({ message: "Missing fields" });
  }

  const isValid = verifyOTP(mobile, otp);

  if (!isValid) {
    return res.status(400).json({ message: "Invalid OTP" });
  }

  let user = await prisma.user.findUnique({
    where: { mobile },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        mobile,
        role,
      },
    });
  }

  const token = jwt.sign(
    { userId: user.id, role: user.role },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" }
  );

  res.json({
    message: "Login successful",
    token,
    user,
  });
};
