import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ManageApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    const { data } = await API.get("/applications/recruiter");
    setApplications(data);
  };

  const updateStatus = async (id, status) => {
    await API.put(`/applications/${id}/status`, { status });
    alert("Updated!");
    fetchApps();
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h2>Manage Applications</h2>

        {applications.map((app) => (
          <div className="card p-3 mb-3" key={app._id}>
            <h5>{app.user.name}</h5>
            <p>Email: {app.user.email}</p>
            <p>Skills: {app.user.skills.join(", ")}</p>

            <span className="badge bg-info mb-2">
              {app.job.title}
            </span>

            <div className="d-flex gap-2">
              <button
                className="btn btn-warning btn-sm"
                onClick={() => updateStatus(app._id, "shortlisted")}
              >
                Shortlist
              </button>

              <button
                className="btn btn-primary btn-sm"
                onClick={() => updateStatus(app._id, "interviewed")}
              >
                Interviewed
              </button>

              <button
                className="btn btn-success btn-sm"
                onClick={() => updateStatus(app._id, "selected")}
              >
                Select
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => updateStatus(app._id, "rejected")}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageApplications;