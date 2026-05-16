import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    if (user.role === "jobseeker") fetchRecommendations();
  }, []);

  const fetchRecommendations = async () => {
    const { data } = await API.get("/recommend/jobs");
    setJobs(data);
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h3>Welcome, {user.name}</h3>

        {/* JOB SEEKER DASHBOARD */}
        {user.role === "jobseeker" && (
          <>
            <h5 className="mt-4">AI Recommended Jobs</h5>

            <div className="row">
              {jobs.map((item) => (
                <div className="col-md-4" key={item.job._id}>
                  <div className="card p-3 mb-3">
                    <h5>{item.job.title}</h5>
                    <p>{item.job.description}</p>
                    <small>Score: {item.score}</small>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {user.role === "recruiter" && (
          <div className="alert alert-success mt-3">
            Post jobs and manage applications
          </div>
        )}

        {user.role === "admin" && (
          <div className="alert alert-warning mt-3">
            Monitor platform analytics
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;