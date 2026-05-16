import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Applications() {
  const [apps, setApps] = useState([]);

  useEffect(() => {
    fetchApps();
  }, []);

  const fetchApps = async () => {
    const { data } = await API.get("/applications/my");
    setApps(data);
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h3>My Applications</h3>

        {apps.map((app) => (
          <div key={app._id} className="card p-3 mb-2">
            <h5>{app.job.title}</h5>

            <span
              className={`badge ${
                app.status === "selected"
                  ? "bg-success"
                  : app.status === "rejected"
                  ? "bg-danger"
                  : "bg-secondary"
              }`}
            >
              {app.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Applications;