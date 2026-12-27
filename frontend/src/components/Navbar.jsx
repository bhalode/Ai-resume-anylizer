import { Link } from "react-router-dom";

function Navbar() {
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("analysis");

    window.location.href = "/login";
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          🤖 AI Resume Analyzer
        </Link>

        <div className="ms-auto d-flex gap-2">

          <Link
            className="btn btn-outline-light"
            to="/"
          >
            Home
          </Link>

          {token ? (
            <>
              <Link
                className="btn btn-outline-light"
                to="/dashboard"
              >
                Dashboard
              </Link>

              <Link
                className="btn btn-success"
                to="/upload"
              >
                Upload Resume
              </Link>

              <button
                className="btn btn-danger"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                className="btn btn-outline-light"
                to="/login"
              >
                Login
              </Link>

              <Link
                className="btn btn-warning"
                to="/register"
              >
                Register
              </Link>
            </>
          )}

        </div>
      </div>
    </nav>
  );
}

export default Navbar;