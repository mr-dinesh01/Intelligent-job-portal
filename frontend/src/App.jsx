import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Profile from "./pages/Profile";
import Applications from "./pages/Applications";
import AdminDashboard from "./pages/AdminDashboard";
import PostJob from "./pages/PostJob";
import ManageApplications from "./pages/ManageApplications";
import Activate from "./pages/Activate";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/activate/:token" element={<Activate />} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
      <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

      <Route path="/jobs" element={<ProtectedRoute role="jobseeker"><Jobs /></ProtectedRoute>} />
      <Route path="/applications" element={<ProtectedRoute role="jobseeker"><Applications /></ProtectedRoute>} />

      <Route path="/post-job" element={<ProtectedRoute role="recruiter"><PostJob /></ProtectedRoute>} />
      <Route path="/manage-applications" element={<ProtectedRoute role="recruiter"><ManageApplications /></ProtectedRoute>} />

      <Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
    </Routes>
  );
}

export default App;