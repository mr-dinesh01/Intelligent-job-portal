import Job from "../models/Job.js";
import User from "../models/User.js";

/**
 * @desc Get recommended jobs for a user
 */
export const recommendJobs = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const jobs = await Job.find();

    const recommendations = jobs.map(job => {
      const requiredSkills = job.requiredSkills || [];

      const matchedSkills = requiredSkills.filter(skill =>
        user.skills.includes(skill)
      );

      const skillScore =
        requiredSkills.length > 0
          ? matchedSkills.length / requiredSkills.length
          : 0;

      // BONUS: Add experience weight
      const experienceWeight = 0.1 * user.experience;

      const finalScore = skillScore + experienceWeight;

      return {
        job,
        score: finalScore.toFixed(2)
      };
    });

    // Sort by score (descending)
    recommendations.sort((a, b) => b.score - a.score);

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Recommend candidates for a job (Recruiter)
 */
export const recommendCandidates = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);

    const users = await User.find({ role: "jobseeker" });

    const recommendations = users.map(user => {
      const matchedSkills = job.requiredSkills.filter(skill =>
        user.skills.includes(skill)
      );

      const skillScore =
        job.requiredSkills.length > 0
          ? matchedSkills.length / job.requiredSkills.length
          : 0;

      const experienceWeight = 0.1 * user.experience;

      const finalScore = skillScore + experienceWeight;

      return {
        user,
        score: finalScore.toFixed(2)
      };
    });

    recommendations.sort((a, b) => b.score - a.score);

    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};