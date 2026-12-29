
import { Navigate, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let analysis = localStorage.getItem("analysis") || "";

  try {
    const parsed = JSON.parse(analysis);
    if (typeof parsed === "string") analysis = parsed;
  } catch (error) {}

  analysis = analysis
    .replace(/\\n/g, "\n")
    .replace(/\\\*/g, "*")
    .replace(/\\`/g, "`")
    .replace(/\\#/g, "#");

  if (!token) return <Navigate to="/login" replace />;

  const scoreMatch = analysis.match(
    /Resume\s*Score[\s\S]{0,150}?(\d{1,3})\s*\/\s*100/i
  );
  const score = scoreMatch ? Number(scoreMatch[1]) : 0;

  // Extract sections from AI report
  const getSection = (start, endPatterns) => {
    const startIndex = analysis.search(start);
    if (startIndex === -1) return "";

    const remaining = analysis.slice(startIndex);
    let endIndex = remaining.length;

    endPatterns.forEach((pattern) => {
      const match = pattern.exec(remaining);
      if (match && match.index > 0) {
        endIndex = Math.min(endIndex, match.index);
      }
    });

    return remaining.slice(0, endIndex)
      .replace(/^#+.*\n/, "")
      .trim();
  };

  const sectionPatterns = [
    /^#{1,4}\s*\d*[️⃣.\s]*Skills Found/im,
    /^\s*\d+[️⃣.)]\s*Skills Found/im,
    /\*\*Skills Found/im,
  ];

  const skillsText = getSection(
    /#{1,4}\s*\d*[️⃣.\s]*Skills Found|\d+[️⃣.)]\s*Skills Found|\*\*Skills Found/i,
    [
      /#{1,4}\s*\d*[️⃣.\s]*Missing/im,
      /#{1,4}\s*\d*[️⃣.\s]*Improvement/im,
      /#{1,4}\s*\d*[️⃣.\s]*Resume Score/im,
    ]
  );

  const missingText = getSection(
    /#{1,4}\s*\d*[️⃣.\s]*(Missing|Missing Skills)|\*\*Missing Skills/i,
    [
      /#{1,4}\s*\d*[️⃣.\s]*Improvement/im,
      /#{1,4}\s*\d*[️⃣.\s]*Resume Score/im,
    ]
  );

  const suggestionsText = getSection(
    /#{1,4}\s*\d*[️⃣.\s]*Improvement Suggestions|\*\*Improvement Suggestions/i,
    []
  );

  const cleanText = (text) =>
    text
      .replace(/\*\*/g, "")
      .replace(/\|/g, " ")
      .replace(/^\s*[-#]+\s*/gm, "")
      .replace(/^\s*:?-{2,}:?\s*$/gm, "")
      .replace(/\\n/g, "\n")
      .trim();

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("analysis");
    navigate("/login");
  };

  const cardStyle = {
    border: "none",
    borderRadius: "18px",
    boxShadow: "0 5px 22px rgba(0,0,0,0.07)",
    height: "100%",
  };

  const headingStyle = {
    fontWeight: "700",
    marginBottom: "18px",
  };

  return (
    <>
      <Navbar />

      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
          <div>
            <h2 className="fw-bold mb-1">Resume Analysis Dashboard</h2>
            <p className="text-secondary mb-0">
              Your AI-powered resume performance report
            </p>
          </div>
          <button
            className="btn btn-outline-danger"
            onClick={logout}
          >
            Logout
          </button>
        </div>

        {!analysis ? (
          <div className="alert alert-warning text-center p-4">
            No resume analysis found. Please upload your resume again.
            <br />
            <button
              className="btn btn-primary mt-3"
              onClick={() => navigate("/upload")}
            >
              Upload Resume
            </button>
          </div>
        ) : (
          <>
            <div className="row g-4 mb-4">
              <div className="col-md-6">
                <div
                  className="card p-4 text-center text-white"
                  style={{
                    ...cardStyle,
                    background: "linear-gradient(135deg,#312e81,#6366f1)",
                  }}
                >
                  <h5>Resume Score</h5>
                  <div
                    className="mx-auto my-3 rounded-circle d-flex align-items-center justify-content-center"
                    style={{
                      width: "145px",
                      height: "145px",
                      border: "9px solid rgba(255,255,255,0.35)",
                      boxShadow: "inset 0 0 0 5px rgba(255,255,255,0.12)",
                    }}
                  >
                    <div>
                      <h1 className="fw-bold mb-0">
                        {scoreMatch ? score : "N/A"}
                      </h1>
                      <small>/100</small>
                    </div>
                  </div>
                  <p className="mb-0">
                    {scoreMatch
                      ? score >= 80
                        ? "Excellent Resume"
                        : score >= 60
                        ? "Good Foundation - Keep Improving"
                        : "Needs Improvement"
                      : "Score not detected"}
                  </p>
                </div>
              </div>

              <div className="col-md-6">
                <div
                  className="card p-4"
                  style={{
                    ...cardStyle,
                    background: "linear-gradient(135deg,#065f46,#10b981)",
                    color: "white",
                  }}
                >
                  <h5>AI Analysis</h5>
                  <h2 className="fw-bold mt-4">Completed</h2>
                  <p className="mb-0">
                    Your resume has been analyzed successfully.
                  </p>
                  <button
                    className="btn btn-light mt-4"
                    onClick={() => navigate("/upload")}
                  >
                    Upload Another Resume
                  </button>
                </div>
              </div>
            </div>

            <div className="row g-4 mb-4">
              <div className="col-md-6">
                <div className="card p-4" style={cardStyle}>
                  <h4 style={{ ...headingStyle, color: "#059669" }}>
                    <span className="me-2">✓</span> Skills Found
                  </h4>
                  <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.8" }}>
                    {cleanText(skillsText) ||
                      "See complete report below for detected skills."}
                  </div>
                </div>
              </div>

              <div className="col-md-6">
                <div className="card p-4" style={cardStyle}>
                  <h4 style={{ ...headingStyle, color: "#dc2626" }}>
                    <span className="me-2">!</span> Missing Skills
                  </h4>
                  <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.8" }}>
                    {cleanText(missingText) ||
                      "See complete report below for missing skills."}
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-4 mb-4" style={cardStyle}>
              <h4 style={{ ...headingStyle, color: "#4f46e5" }}>
                Improvement Suggestions
              </h4>
              <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.8" }}>
                {cleanText(suggestionsText) ||
                  "See complete report below for suggestions."}
              </div>
            </div>

            <div className="card p-4" style={cardStyle}>
              <h4 className="fw-bold mb-3">Complete Resume Analysis</h4>
              <div
                style={{
                  whiteSpace: "pre-wrap",
                  overflowWrap: "anywhere",
                  lineHeight: "1.8",
                  fontSize: "14px",
                }}
              >
                {cleanText(analysis)}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default Dashboard;
