// Import useNavigate from react-router-dom to navigate programmatically
import { useNavigate } from "react-router-dom";

// Import useState and useEffect from React
import { useState, useEffect } from "react";

// Define the Home component
function Home() {
  // useNavigate hook to programmatically navigate to other routes
  const navigate = useNavigate();

  // State to store selected difficulty level, default is "easy"
  const [difficulty, setDifficulty] = useState("easy");

  // State to store the best score retrieved from localStorage
  const [bestScore, setBestScore] = useState(0);

  // Load best score from localStorage only once when component mounts
  useEffect(() => {
    const stored = localStorage.getItem("bestScore");
    if (stored) setBestScore(Number(stored)); // Convert string to number
  }, []);

  // Render the UI
  return (
    <div style={styles.container}>
      {/* Main card container with fade-in animation */}
      <div style={styles.card} className="fade-in">
        {/* Heading */}
        <h1 style={styles.heading}>🎯 Welcome to the Quiz Challenge</h1>

        {/* Subheading text */}
        <p style={styles.subHeading}>
          Test your knowledge with <b>fun questions!</b>
        </p>

        {/* Difficulty selection dropdown */}
        <label style={{ display: "block", marginBottom: "20px" }}>
          <span style={{ fontWeight: "600" }}>Select Difficulty:</span>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)} // Update difficulty state
            style={styles.select}
            aria-label="Select Difficulty"
          >
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </label>

        {/* Display best score retrieved from localStorage */}
        <p style={{ marginBottom: "15px", fontWeight: "500", color: "#2563eb" }}>
          🏆 Best Score: {bestScore}
        </p>

        {/* Start quiz button which navigates to /quiz and passes selected difficulty as state */}
        <button
          style={styles.startBtn}
          onClick={() => navigate("/quiz", { state: { difficulty } })}
        >
          Start Quiz 🚀
        </button>
      </div>
    </div>
  );
}

// Inline styles used for the component UI
const styles = {
  // Full-height container with centered content and dark gradient background
  container: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",
    background: "linear-gradient(135deg, #0f172a, #1e293b)", // subtle dark background
    padding: "20px",
  },
  // Style for the select dropdown
  select: {
    marginTop: "10px",
    padding: "8px 12px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "1rem",
  },
  // Card container with white background, padding, rounded corners, and shadow
  card: {
    background: "#ffffff",
    padding: "50px 40px",
    borderRadius: "18px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)", // softer shadow
    textAlign: "center",
    maxWidth: "420px",
    width: "100%",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  },
  // Heading style
  heading: {
    fontSize: "2rem",
    fontWeight: "700",
    color: "#1e293b", // professional dark blue
    marginBottom: "15px",
    lineHeight: "1.3",
  },
  // Subheading style
  subHeading: {
    fontSize: "1.1rem",
    color: "#6b7280", // neutral gray
    marginBottom: "35px",
  },
  // Start quiz button style with gradient background and shadow
  startBtn: {
    padding: "14px 32px",
    fontSize: "1.1rem",
    fontWeight: "600",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    background: "linear-gradient(90deg, #2563eb, #3b82f6)", // blue gradient (professional)
    boxShadow: "0 6px 18px rgba(37,99,235,0.3)",
    transition: "all 0.3s ease",
  },
};

// Add hover effect to the card (won’t work with inline styles unless using a styling solution like CSS-in-JS)
styles.card[":hover"] = {
  transform: "translateY(-6px)",
  boxShadow: "0 14px 35px rgba(0,0,0,0.2)",
};

// Add hover effect to the start button
styles.startBtn[":hover"] = {
  transform: "translateY(-3px)",
  boxShadow: "0 10px 25px rgba(37,99,235,0.4)",
};

// Export the Home component as default
export default Home;
