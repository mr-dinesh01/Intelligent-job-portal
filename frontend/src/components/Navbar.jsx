import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <Link className="navbar-brand" to="/dashboard">
        Job Portal
      </Link>

      <div className="d-flex gap-3 align-items-center">

        {user?.role === "jobseeker" && (
          <>
            <Link className="text-white" to="/jobs">Jobs</Link>
            <Link className="text-white" to="/applications">Applications</Link>
            <Link className="text-white" to="/profile">Profile</Link>
          </>
        )}

        {user?.role === "recruiter" && (
          <>
            <Link className="text-white" to="/post-job">Post Job</Link>
            <Link className="text-white" to="/manage-applications">Applications</Link>
            <Link className="text-white" to="/profile">Profile</Link>
          </>
        )}

        {user?.role === "admin" && (
          <Link className="text-warning" to="/admin">Admin</Link>
        )}

        <button onClick={logout} className="btn btn-danger btn-sm">
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;