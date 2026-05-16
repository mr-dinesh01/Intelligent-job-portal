import express from "express";
import {
  registerUser,
  activateUser,
  loginUser
} from "../controllers/authController.js";

const router = express.Router();

router.post("/register", registerUser);
router.get("/activate/:token", activateUser);
router.post("/login", loginUser);

export default router;