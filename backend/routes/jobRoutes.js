import express from "express";
import {
  createJob,
  getAllJobs,
  getMyJobs,
  getJobById
} from "../controllers/jobController.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public
router.get("/", getAllJobs);
router.get("/:id", getJobById);

// Recruiter only
router.post("/", protect, authorizeRoles("recruiter"), createJob);
router.get("/recruiter/my-jobs", protect, authorizeRoles("recruiter"), getMyJobs);

export default router;

