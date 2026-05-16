import React, { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    skills: "",
    certifications: "",
    experience: ""
  });

  const [resume, setResume] = useState(null);

  useEffect(() => {
    fetchProfile();
  }, []);

  // 📌 Fetch Profile
  const fetchProfile = async () => {
    try {
      const { data } = await API.get("/users/profile");

      setProfile({
        name: data.name,
        email: data.email,
        skills: data.skills?.join(", ") || "",
        certifications: data.certifications?.join(", ") || "",
        experience: data.experience || ""
      });
    } catch (err) {
      console.log(err);
    }
  };

  // 📌 Handle input change
  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // 📌 Update profile (only job seeker needs full update)
  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      await API.put("/users/profile", {
        skills: profile.skills.split(",").map((s) => s.trim()),
        certifications: profile.certifications
          .split(",")
          .map((c) => c.trim()),
        experience: profile.experience
      });

      alert("Profile updated successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Error updating profile");
    }
  };

  // 📌 Upload Resume (Job Seeker only)
  const uploadResume = async () => {
    if (!resume) return alert("Please select a PDF file");

    const formData = new FormData();
    formData.append("resume", resume);

    try {
      await API.post("/users/upload-resume", formData, {
        headers: {
          "Content-Type": "multipart/form-data"
        }
      });

      alert("Resume uploaded successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Upload failed");
    }
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h2>My Profile</h2>

        {/* COMMON INFO */}
        <div className="card p-3 mb-3">
          <h5>Basic Information</h5>

          <input
            className="form-control my-2"
            value={profile.name}
            disabled
          />

          <input
            className="form-control my-2"
            value={profile.email}
            disabled
          />

          <input
            className="form-control my-2"
            value={user?.role}
            disabled
          />
        </div>

        {/* 👨‍💻 JOB SEEKER UI */}
        {user?.role === "jobseeker" && (
          <>
            <form onSubmit={updateProfile} className="card p-3">
              <h5>Update Your Profile</h5>

              <input
                name="skills"
                className="form-control my-2"
                placeholder="Skills (comma separated)"
                value={profile.skills}
                onChange={handleChange}
              />

              <input
                name="certifications"
                className="form-control my-2"
                placeholder="Certifications"
                value={profile.certifications}
                onChange={handleChange}
              />

              <input
                name="experience"
                type="number"
                className="form-control my-2"
                placeholder="Experience (years)"
                value={profile.experience}
                onChange={handleChange}
              />

              <button className="btn btn-primary mt-2">
                Update Profile
              </button>
            </form>

            {/* RESUME UPLOAD */}
            <div className="card p-3 mt-4">
              <h5>Upload Resume (PDF only)</h5>

              <input
                type="file"
                className="form-control my-2"
                accept="application/pdf"
                onChange={(e) => setResume(e.target.files[0])}
              />

              <button onClick={uploadResume} className="btn btn-success">
                Upload Resume
              </button>
            </div>
          </>
        )}

        {/* 🧑‍💼 RECRUITER UI */}
        {user?.role === "recruiter" && (
          <div className="card p-3">
            <h5>Recruiter Profile</h5>
            <p>You can:</p>
            <ul>
              <li>Post jobs</li>
              <li>Manage applications</li>
              <li>Shortlist candidates</li>
            </ul>
          </div>
        )}

        {/* 🛡️ ADMIN UI */}
        {user?.role === "admin" && (
          <div className="card p-3">
            <h5>Admin Profile</h5>
            <p>You have full control over the platform.</p>
            <ul>
              <li>View analytics dashboard</li>
              <li>Monitor users and jobs</li>
              <li>Analyze hiring trends</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;