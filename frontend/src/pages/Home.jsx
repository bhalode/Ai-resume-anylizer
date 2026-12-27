import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <div className="container mt-5">

        <div className="row align-items-center">

          {/* Left Side */}
          <div className="col-md-7">

            <h1 className="display-4 fw-bold">
              AI Resume Analyzer 🤖
            </h1>

            <p className="lead text-muted mt-3">
              Analyze your resume with AI and discover your
              strengths, missing skills, and areas for improvement.
            </p>

            <div className="mt-4">

              <Link
                to="/upload"
                className="btn btn-primary btn-lg me-2"
              >
                📄 Analyze My Resume
              </Link>

              <Link
                to="/login"
                className="btn btn-outline-dark btn-lg"
              >
                Login
              </Link>
              <Link
  to="/register"
  className="btn btn-outline-success btn-lg ms-2"
>
  Register
</Link>

            </div>

          </div>

          {/* Right Side */}
          <div className="col-md-5 mt-4 mt-md-0">

            <div className="card shadow-lg p-4">

              <h3 className="text-center">
                Resume Analysis
              </h3>

              <hr />

              <div className="alert alert-success">
                ⭐ Resume Score
                <strong className="float-end">
                  92/100
                </strong>
              </div>

              <div className="alert alert-primary">
                💻 Skills Found
                <strong className="float-end">
                  AI + Python
                </strong>
              </div>

              <div className="alert alert-danger">
                ⚠️ Missing Skills
                <strong className="float-end">
                  Cloud
                </strong>
              </div>

              <div className="alert alert-warning">
                💡 Improvement Suggestions
                <strong className="float-end">
                  7
                </strong>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Features Section */}
      <div className="container mt-5 mb-5">

        <h2 className="text-center mb-4">
          Why Use AI Resume Analyzer?
        </h2>

        <div className="row g-4">

          <div className="col-md-4">
            <div className="card shadow-sm h-100 p-4 text-center">
              <h3>📊</h3>
              <h4>Resume Score</h4>
              <p className="text-muted">
                Get an AI-generated score for your resume.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100 p-4 text-center">
              <h3>💻</h3>
              <h4>Skill Analysis</h4>
              <p className="text-muted">
                Find your existing skills and missing skills.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100 p-4 text-center">
              <h3>💡</h3>
              <h4>AI Suggestions</h4>
              <p className="text-muted">
                Get useful suggestions to improve your resume.
              </p>
            </div>
          </div>

        </div>

      </div>
            {/* Footer */}
      <footer className="bg-dark text-white text-center p-4 mt-5">
        <h5>🤖 AI Resume Analyzer</h5>

        <p className="mb-1">
          AI-powered resume analysis for smarter career growth.
        </p>

        <small className="text-secondary">
          © 2026 AI Resume Analyzer. All Rights Reserved.
        </small>
      </footer>
    </>
  );
}

export default Home;