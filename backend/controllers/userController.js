import User from "../models/User.js";

/**
 * @desc Get user profile
 */
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Update profile
 */
export const updateProfile = async (req, res) => {
  try {
    const { skills, certifications, experience } = req.body;

    const user = await User.findById(req.user._id);

    if (!user) return res.status(404).json({ message: "User not found" });

    user.skills = skills || user.skills;
    user.certifications = certifications || user.certifications;
    user.experience = experience || user.experience;

    await user.save();

    res.json({ message: "Profile updated", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Upload resume
 */
export const uploadResume = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.resume = `/uploads/${req.file.filename}`;

    await user.save();

    res.json({
      message: "Resume uploaded successfully",
      resume: user.resume
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Get all candidates (for recruiters)
 */
export const getAllCandidates = async (req, res) => {
  try {
    const users = await User.find({ role: "jobseeker" }).select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};