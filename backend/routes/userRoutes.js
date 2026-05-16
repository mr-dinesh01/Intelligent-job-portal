import express from "express";
import {
  getProfile,
  updateProfile,
  uploadResume,
  getAllCandidates
} from "../controllers/userController.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// User profile
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

// Resume upload
router.post(
  "/upload-resume",
  protect,
  upload.single("resume"),
  uploadResume
);

// Recruiter access
router.get(
  "/candidates",
  protect,
  authorizeRoles("recruiter", "admin"),
  getAllCandidates
);

export default router;