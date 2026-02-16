import express from "express";
import { upload } from "../utils/multer";   // ✅ named import
import { uploadDocument } from "../controllers/document.controller";

const router = express.Router();

router.post("/upload", upload.single("file"), uploadDocument);

export default router;
