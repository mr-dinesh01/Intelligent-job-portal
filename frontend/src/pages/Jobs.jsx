import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async (keyword = "") => {
    const { data } = await API.get(`/jobs?keyword=${keyword}`);
    setJobs(data);
  };

  const applyJob = async (id) => {
    await API.post("/applications/apply", { jobId: id });
    alert("Applied!");
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h3>Explore Jobs</h3>

        <input
          className="form-control my-3"
          placeholder="Search jobs..."
          onChange={(e) => {
            setSearch(e.target.value);
            fetchJobs(e.target.value);
          }}
        />

        <div className="row">
          {jobs.map((job) => (
            <div className="col-md-4" key={job._id}>
              <div className="card p-3 mb-3">
                <h5>{job.title}</h5>
                <p>{job.description}</p>
                <p>{job.requiredSkills.join(", ")}</p>

                <button
                  className="btn btn-primary"
                  onClick={() => applyJob(job._id)}
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Jobs;