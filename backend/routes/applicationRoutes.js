import express from "express";
import {
  applyJob,
  getMyApplications,
  getApplicationsForRecruiter,
  updateApplicationStatus
} from "../controllers/applicationController.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Job seeker
router.post("/apply", protect, authorizeRoles("jobseeker"), applyJob);
router.get("/my", protect, authorizeRoles("jobseeker"), getMyApplications);

// Recruiter
router.get(
  "/recruiter",
  protect,
  authorizeRoles("recruiter"),
  getApplicationsForRecruiter
);

router.put(
  "/:id/status",
  protect,
  authorizeRoles("recruiter"),
  updateApplicationStatus
);

export default router;