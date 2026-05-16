import React, { useState } from "react";
import API from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const { data } = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data));

      navigate("/dashboard");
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

        <h4 className="text-center mb-3">Welcome Back</h4>

        <form onSubmit={handleLogin}>
          
          <input
            className="form-control my-2"
            placeholder="Email Address"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="form-control my-2"
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-primary w-100 mt-3">
            Login
          </button>
        </form>

        <div className="text-center mt-3">
          <small className="text-muted">
            New to platform?
          </small>
          <br />
          <Link to="/signup" className="text-decoration-none fw-semibold">
            Create an account
          </Link>
        </div>

      </div>
    </div>
  );
}

export default Login;