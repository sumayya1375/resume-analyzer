import React, { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [jobDesc, setjobDesc] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  // 1. Corrected the function structure (removed stray brackets)
  async function Analyze() {
    if (!jobDesc) {
      setResult("Please paste a job description first.");
      return;
    }

    setLoading(true);
    setResult("");

    setTimeout(() => {
      const skillsList = ["JavaScript", "React", "Node", "Python"];
      
      // 2. Logic to check for skills in the text area
      const found = skillsList.filter(skill =>
        jobDesc.toLowerCase().includes(skill.toLowerCase())
      );

      setResult(found.length > 0 ? "Skills found: " + found.join(", ") : "No matching skills found.");
      setLoading(false);
    }, 1000);
  }

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>AI Resume Analyzer</h1>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <br /><br />

      <textarea
        placeholder="Paste a job Description"
        value={jobDesc}
        onChange={(e) => setjobDesc(e.target.value)}
        style={{ width: "100%", height: "120px" }} // 3. Fixed invalid "120px%"
      />
      <br /><br />

      {/* 4. Fixed: Now calls the Analyze function instead of just setting a string */}
      <button onClick={Analyze} disabled={loading}>
        {loading ? "Analyzing..." : "Analyze Resume"}
      </button>

      <div>
        <h3>Result:</h3>
        {/* 5. Corrected the conditional rendering display */}
        <p>
          {loading ? "Analyzing..." : result || "No result yet"}
        </p>
      </div>
    </div>
  );
}

export default App;
