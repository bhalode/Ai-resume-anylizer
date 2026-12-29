
import { useState } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";

function UploadResume() {
  const token = localStorage.getItem("token");

  const [selectedFile, setSelectedFile] = useState(null);
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      alert("Please select a PDF resume.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      setLoading(true);

      const response = await axios.post(
        "https://ai-resume-anylizer-1.onrender.com/upload-resume",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data);

      setAnalysis(response.data.analysis);

      localStorage.setItem(
        "analysis",
        JSON.stringify(response.data.analysis)
      );

      const oldHistory = JSON.parse(
        localStorage.getItem("resumeHistory") || "[]"
      );

      oldHistory.push({
        date: new Date().toLocaleString(),
        analysis: response.data.analysis,
      });

      localStorage.setItem(
        "resumeHistory",
        JSON.stringify(oldHistory)
      );

      alert("Resume Uploaded Successfully ✅");

      window.location.href = "/dashboard";

    } catch (error) {
      console.log("Upload Error:", error.response?.data || error.message);

      alert(
        error.response?.data?.detail || "Upload Failed"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div
        className="container mt-5"
        style={{ maxWidth: "650px" }}
      >
        <div className="card shadow p-4">
          <h2 className="text-center mb-4">
            Upload Resume
          </h2>

          <div className="mb-3">
            <label className="form-label">
              Choose Resume (PDF)
            </label>

            <input
              type="file"
              className="form-control"
              accept=".pdf"
              onChange={handleFileChange}
            />
          </div>

          {selectedFile && (
            <div className="alert alert-success">
              Selected File:{" "}
              <strong>{selectedFile.name}</strong>
            </div>
          )}

          <button
            className="btn btn-primary w-100"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? "Uploading..." : "Upload Resume"}
          </button>

          {analysis && (
            <div className="alert alert-info mt-4">
              <h4>Resume Analysis</h4>

              <pre style={{ whiteSpace: "pre-wrap" }}>
                {analysis}
              </pre>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default UploadResume;
