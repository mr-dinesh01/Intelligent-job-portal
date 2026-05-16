import User from "../models/User.js";
import Job from "../models/Job.js";
import Application from "../models/Application.js";

/**
 * @desc Get admin dashboard stats
 */
export const getDashboardStats = async (req, res) => {
  try {
    // Total counts
    const totalUsers = await User.countDocuments();
    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();

    // Most in-demand skills
    const skills = await Job.aggregate([
      { $unwind: "$requiredSkills" },
      {
        $group: {
          _id: "$requiredSkills",
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    // Average time-to-hire (selected applications)
    const avgTimeToHire = await Application.aggregate([
      { $match: { status: "selected" } },
      {
        $project: {
          timeTaken: {
            $subtract: ["$updatedAt", "$createdAt"]
          }
        }
      },
      {
        $group: {
          _id: null,
          avgTime: { $avg: "$timeTaken" }
        }
      }
    ]);

    res.json({
      totalUsers,
      totalJobs,
      totalApplications,
      topSkills: skills,
      avgTimeToHire: avgTimeToHire[0]?.avgTime || 0
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};