import { Request, Response } from "express";
import { prisma } from "../prisma";

export const uploadDocument = async (req: Request, res: Response) => {
  try {
    const user = req.user as any; // assuming auth middleware sets req.user
    const { companyId, type } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const document = await prisma.document.create({
      data: {
        companyId,
        uploadedBy: user.id,
        type,
        fileUrl: req.file.filename,
        status: "PENDING",
      },
    });

    return res.status(201).json({
      message: "Document uploaded successfully",
      document,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Upload failed" });
  }
};
