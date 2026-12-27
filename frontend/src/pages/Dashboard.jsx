import Navbar from "../components/Navbar";
import { Navigate } from "react-router-dom";

function Dashboard() {
  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const analysis = localStorage.getItem("analysis");

  // Login protection
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // AI response ko normal text me convert karo
  const cleanAnalysis = analysis
    ? analysis.replace(/\\n/g, "\n")
    : "";

  // Resume Score
  const scoreMatch = cleanAnalysis.match(
    /Resume Score:\s*\**(\d+)\s*\/\s*100/i
  );

  const score = scoreMatch ? scoreMatch[1] : "N/A";

  // Skills Found
  const skillsMatch = cleanAnalysis.match(
    /\*\*Skills Found:\*\*(.*?)(?=\*\*Missing Skills:\*\*)/s
  );

  // Missing Skills
  const missingMatch = cleanAnalysis.match(
    /\*\*Missing Skills:\*\*(.*?)(?=\*\*Improvement Suggestions:\*\*)/s
  );

  // Improvement Suggestions
  const suggestionsMatch = cleanAnalysis.match(
    /\*\*Improvement Suggestions:\*\*(.*)/s
  );

  const skills = skillsMatch ? skillsMatch[1].trim() : "";

  const missingSkills = missingMatch
    ? missingMatch[1].trim()
    : "";

  const suggestions = suggestionsMatch
    ? suggestionsMatch[1].trim()
    : "";

  return (
    <>
      <Navbar />

      <div className="container mt-5 mb-5">

        {/* Welcome */}
        <div className="card shadow p-4">

          <h2>
            Welcome {user?.full_name} 👋
          </h2>

          <p className="text-muted">
            Email: {user?.email}
          </p>

          <hr />

          <h3>AI Resume Analyzer Dashboard</h3>

          {/* Resume Status */}
          <div className="alert alert-success mt-4">
            <strong>Resume Status:</strong>
            <br />

            {analysis
              ? "Resume analyzed successfully ✅"
              : "No resume uploaded yet."}
          </div>

          {analysis && (
            <>
              {/* Resume Score */}
              <div className="card shadow-sm mt-4 p-4 text-center">

                <h4>⭐ Resume Score</h4>

                <h1 className="text-success mt-3">
                  {score !== "N/A" ? `${score}/100` : "N/A"}
                </h1>

                <div
                  className="progress mt-3"
                  style={{ height: "25px" }}
                >
                  <div
                    className="progress-bar bg-success"
                    role="progressbar"
                    style={{
                      width:
                        score !== "N/A"
                          ? `${parseInt(score)}%`
                          : "0%",
                    }}
                  >
                    {score !== "N/A"
                      ? `${score}/100`
                      : "N/A"}
                  </div>
                </div>

                <p className="text-muted mt-2">

                  {score !== "N/A" &&
                  parseInt(score) >= 80
                    ? "Excellent Resume! 🎉"
                    : score !== "N/A" &&
                      parseInt(score) >= 60
                    ? "Good Resume 👍"
                    : "Resume needs improvement 📈"}

                </p>

                <p className="text-muted">
                  Overall Resume Score
                </p>

              </div>

              {/* Skills Found */}
              <div className="card shadow-sm mt-4 p-4">

                <h4 className="text-primary">
                  💻 Skills Found
                </h4>

                <div className="mt-3">

                  {skills
                    .split("\n")
                    .filter(
                      (item) => item.trim() !== ""
                    )
                    .map((skill, index) => (

                      <span
                        key={index}
                        className="badge bg-primary me-2 mb-2 p-2"
                        style={{
                          fontSize: "14px",
                          whiteSpace: "normal",
                          overflowWrap: "anywhere",
                          display: "inline-block",
                          maxWidth: "100%",
                          textAlign: "left",
                        }}
                      >
                        {skill.replace(
                          /^\d+\.\s*/,
                          ""
                        )}
                      </span>

                    ))}

                </div>

              </div>

              {/* Missing Skills */}
              <div className="card shadow-sm mt-4 p-4">

                <h4 className="text-danger">
                  ⚠️ Missing Skills
                </h4>

                <div className="mt-3">

                  {missingSkills
                    .split("\n")
                    .filter(
                      (item) => item.trim() !== ""
                    )
                    .map((skill, index) => (

                      <span
                        key={index}
                        className="badge bg-danger me-2 mb-2 p-2"
                        style={{
                          fontSize: "14px",
                          whiteSpace: "normal",
                          overflowWrap: "anywhere",
                          display: "inline-block",
                          maxWidth: "100%",
                          textAlign: "left",
                        }}
                      >
                        {skill.replace(
                          /^\d+\.\s*/,
                          ""
                        )}
                      </span>

                    ))}

                </div>

              </div>

              {/* Improvement Suggestions */}
              <div className="card shadow-sm mt-4 p-4">

                <h4 className="text-warning">
                  💡 Improvement Suggestions
                </h4>

                <div className="mt-3">

                  {suggestions
                    .split("\n")
                    .filter(
                      (item) => item.trim() !== ""
                    )
                    .map((suggestion, index) => (

                      <div
                        key={index}
                        className="alert alert-light border-start border-warning border-4 mb-3"
                        style={{
                          overflowWrap: "anywhere",
                        }}
                      >
                        <strong>
                          {index + 1}.
                        </strong>{" "}
                        {suggestion.replace(
                          /^\d+\.\s*/,
                          ""
                        )}
                      </div>

                    ))}

                </div>

              </div>
            </>
          )}

          {!analysis && (
            <div className="text-center mt-4">

              <p className="text-muted">
                Upload your resume to get
                AI-powered analysis.
              </p>

            </div>
          )}

          {/* Buttons */}
          <div className="mt-4">

            <button
              className="btn btn-success me-2"
              onClick={() => {
                window.location.href = "/upload";
              }}
            >
              📤 Upload New Resume
            </button>

            <button
              className="btn btn-danger"
              onClick={() => {

                localStorage.removeItem("token");
                localStorage.removeItem("user");
                localStorage.removeItem("analysis");

                window.location.href = "/login";
              }}
            >
              Logout
            </button>

          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;