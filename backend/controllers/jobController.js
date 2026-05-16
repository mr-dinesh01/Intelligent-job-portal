import Job from "../models/Job.js";

/**
 * @desc Create job (Recruiter only)
 */
export const createJob = async (req, res) => {
  try {
    const { title, description, requiredSkills } = req.body;

    const job = await Job.create({
      title,
      description,
      requiredSkills,
      recruiter: req.user._id
    });

    res.status(201).json({
      success: true,
      job
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Get all jobs
 */
export const getAllJobs = async (req, res) => {
  try {
    const { keyword, skill } = req.query;

    let query = {};

    // Search by title/description
    if (keyword) {
      query.$or = [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } }
      ];
    }

    // Filter by skill
    if (skill) {
      query.requiredSkills = { $in: [skill] };
    }

    const jobs = await Job.find(query)
      .populate("recruiter", "name email")
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Get jobs posted by recruiter
 */
export const getMyJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter: req.user._id });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Get single job
 */
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate(
      "recruiter",
      "name email"
    );

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};