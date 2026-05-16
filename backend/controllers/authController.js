import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import generateToken from "../utils/generateToken.js";
import sendEmail from "../utils/sendEmail.js";

/**
 * @desc Register user (send activation email)
 */
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Create activation token (valid for 10 minutes)
    const activationToken = jwt.sign(
      { name, email, password, role },
      process.env.JWT_SECRET,
      { expiresIn: "10m" }
    );

    const activationLink = `${process.env.CLIENT_URL}/activate/${activationToken}`;

    const message = `
      <h2>Account Activation</h2>
      <p>Click the link below to activate your account:</p>
      <a href="${activationLink}">${activationLink}</a>
      <p>This link expires in 10 minutes.</p>
    `;

    await sendEmail({
      email,
      subject: "Activate your account",
      message
    });

    res.status(200).json({
      success: true,
      message: "Activation email sent"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Activate account
 */
export const activateUser = async (req, res) => {
  try {
    const { token } = req.params;

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const { name, email, password, role } = decoded;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Already activated" });
    }

    const user = await User.create({
      name,
      email,
      password,
      role,
      isVerified: true
    });

    res.status(201).json({
      success: true,
      message: "Account activated successfully"
    });
  } catch (error) {
    res.status(400).json({ message: "Invalid or expired token" });
  }
};

/**
 * @desc Login user
 */
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    if (!user.isVerified) {
      return res.status(401).json({ message: "Please verify your email" });
    }

    const token = generateToken(user);

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};