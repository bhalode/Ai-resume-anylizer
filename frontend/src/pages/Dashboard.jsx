
import { Navigate, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let analysis = localStorage.getItem("analysis") || "";

  // Handle both normal text and JSON-string storage
  try {
    const parsed = JSON.parse(analysis);
    if (typeof parsed === "string") {
      analysis = parsed;
    }
  } catch (error) {
    // Keep original text if it is not JSON
  }

  analysis = analysis.replace(/\\n/g, "\n");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const scoreMatch = analysis.match(
    /Resume\s*Score[\s\S]{0,150}?(\d{1,3})\s*\/\s*100/i
  );

  const score = scoreMatch ? scoreMatch[1] : "N/A";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("analysis");
    navigate("/login");
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5 mb-5">
        <h2 className="text-center mb-4">
          Resume Analysis Dashboard
        </h2>

        {analysis ? (
          <>
            <div className="card shadow p-4 mb-4 text-center">
              <h4>Resume Score</h4>
              <h1 className="text-primary">
                {score}
                {score !== "N/A" ? "/100" : ""}
              </h1>
            </div>

            <div className="card shadow p-4">
              <h4 className="mb-3">Complete Resume Analysis</h4>

              <pre
                style={{
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                  fontFamily: "inherit",
                  fontSize: "15px",
                  lineHeight: "1.7"
                }}
              >
                {analysis}
              </pre>
            </div>
          </>
        ) : (
          <div className="alert alert-warning text-center">
            No resume analysis found. Please upload your resume again.
          </div>
        )}

        <div className="text-center mt-4">
          <button
            className="btn btn-primary me-2"
            onClick={() => navigate("/upload")}
          >
            Upload New Resume
          </button>

          <button
            className="btn btn-danger"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
