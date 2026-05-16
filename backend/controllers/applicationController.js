import Application from "../models/Application.js";
import Job from "../models/Job.js";

/**
 * @desc Apply for a job
 */
export const applyJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    // Check job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // Prevent duplicate applications
    const alreadyApplied = await Application.findOne({
      user: req.user._id,
      job: jobId
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied" });
    }

    const application = await Application.create({
      user: req.user._id,
      job: jobId
    });

    res.status(201).json({
      success: true,
      application
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Get applications (job seeker)
 */
export const getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({
      user: req.user._id
    })
      .populate("job")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Get applications for recruiter jobs
 */
export const getApplicationsForRecruiter = async (req, res) => {
  try {
    // Find jobs created by recruiter
    const jobs = await Job.find({ recruiter: req.user._id });

    const jobIds = jobs.map(job => job._id);

    const applications = await Application.find({
      job: { $in: jobIds }
    })
      .populate("user", "name email skills experience")
      .populate("job", "title")
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc Update application status (Recruiter)
 */
export const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    application.status = status;
    await application.save();

    res.json({
      message: "Status updated",
      application
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};