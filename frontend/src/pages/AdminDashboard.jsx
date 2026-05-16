import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    const { data } = await API.get("/admin/dashboard");
    setStats(data);
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h2>Admin Dashboard</h2>

        <div className="row">
          <div className="col-md-4">
            <div className="card p-3">
              <h5>Total Users</h5>
              <h3>{stats.totalUsers}</h3>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3">
              <h5>Total Jobs</h5>
              <h3>{stats.totalJobs}</h3>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3">
              <h5>Total Applications</h5>
              <h3>{stats.totalApplications}</h3>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <h4>Top Skills</h4>

          {stats.topSkills?.map((skill, i) => (
            <div key={i} className="alert alert-info">
              {skill._id} - {skill.count}
            </div>
          ))}
        </div>

        <div className="mt-4">
          <h4>Average Time to Hire</h4>
          <p>{stats.avgTimeToHire} ms</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;