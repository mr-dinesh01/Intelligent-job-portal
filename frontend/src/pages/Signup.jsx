import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Signup() {
  const [form, setForm] = useState({});
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", form);
      alert("Check email for activation link");
      navigate("/");
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      
      <div className="card shadow-lg p-4" style={{ width: "420px", borderRadius: "15px" }}>
        
        <div className="text-center mb-3">
          <h2 className="fw-bold text-primary">Job Portal</h2>
          <p className="text-muted" style={{ fontSize: "14px" }}>
            Intelligent Skill-Based Job Matching Platform
          </p>
        </div>

        <h4 className="text-center mb-3">Create Account</h4>

        <form onSubmit={handleSignup}>
          
          <input
            name="name"
            className="form-control my-2"
            placeholder="Full Name"
            onChange={handleChange}
          />

          <input
            name="email"
            type="email"
            className="form-control my-2"
            placeholder="Email Address"
            onChange={handleChange}
          />

          <input
            name="password"
            type="password"
            className="form-control my-2"
            placeholder="Password"
            onChange={handleChange}
          />

          <select
            name="role"
            className="form-select my-2"
            onChange={handleChange}
          >
            <option value="jobseeker">👤 Job Seeker</option>
            <option value="recruiter">🏢 Recruiter</option>
            <option value="admin">⚙ Admin</option>
          </select>

          <button className="btn btn-success w-100 mt-3">
            Sign Up
          </button>
        </form>

        <div className="text-center mt-3">
          <small className="text-muted">
            Already have an account?
          </small>
          <br />
          <Link to="/" className="text-decoration-none fw-semibold">
            Login here
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Signup;