import React, { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function PostJob() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    requiredSkills: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const postJob = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      requiredSkills: form.requiredSkills.split(",")
    };

    try {
      await API.post("/jobs", payload);
      alert("Job posted successfully!");
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <div>
      <Navbar />

      <div className="container mt-4">
        <h2>Post Job</h2>

        <form onSubmit={postJob}>
          <input
            name="title"
            className="form-control my-2"
            placeholder="Job Title"
            onChange={handleChange}
          />

          <textarea
            name="description"
            className="form-control my-2"
            placeholder="Job Description"
            onChange={handleChange}
          />

          <input
            name="requiredSkills"
            className="form-control my-2"
            placeholder="Skills (comma separated)"
            onChange={handleChange}
          />

          <button className="btn btn-success">Post Job</button>
        </form>
      </div>
    </div>
  );
}

export default PostJob;