import express from "express";
import {
  recommendJobs,
  recommendCandidates
} from "../controllers/recommendationController.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Job seeker
router.get("/jobs", protect, authorizeRoles("jobseeker"), recommendJobs);

// Recruiter
router.get(
  "/candidates/:jobId",
  protect,
  authorizeRoles("recruiter"),
  recommendCandidates
);

export default router;