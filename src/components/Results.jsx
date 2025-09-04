// Import routing hooks to get state and navigate between pages
import { useLocation, useNavigate } from "react-router-dom";

// Import useEffect from React
import { useEffect } from "react";

// Define the Results component
function Results() {
  // Access the location state to retrieve the answers passed from the Quiz component
  const { state } = useLocation();

  // Hook to navigate programmatically
  const navigate = useNavigate();

  // If no answers are available (e.g. user visits /results directly), show fallback UI
  if (!state?.answers) {
    return (
      <div style={styles.noResult}>
        <p>No results found.</p>
        <button onClick={() => navigate("/")} style={styles.homeBtn}>
          Go Home
        </button>
      </div>
    );
  }

  // Destructure the answers from location state
  const { answers } = state;

  // Calculate the total score by counting correct answers
  const score = answers.filter((a) => a.isCorrect).length;

  // Save best score in localStorage if it's better than the previous one
  useEffect(() => {
    const best = localStorage.getItem("bestScore");
    if (!best || score > Number(best)) {
      localStorage.setItem("bestScore", score);
    }
  }, [score]);

  // Retrieve the best score from localStorage for display
  const bestScore = localStorage.getItem("bestScore");

  // Render the results page
  return (
    <div style={styles.container} className="fade-in">
      {/* Display user score */}
      <h2 style={styles.heading}>
        🏆 You scored {score}/{answers.length}
      </h2>

      {/* Show best score if available */}
      {bestScore && (
        <p style={styles.bestScore}>🌟 Best Score: {bestScore}</p>
      )}

      {/* List of questions with user's answers */}
      <div style={styles.answersList}>
        {answers.map((ans, idx) => (
          <div
            key={idx}
            style={{
              ...styles.answerItem,
              ...(ans.isCorrect ? styles.correct : styles.wrong), // Apply color styling
            }}
          >
            <p style={styles.questionText}>{ans.question}</p>
            <p>
              <strong>Your Answer:</strong> {ans.options[ans.selected]}
            </p>
            {/* Show correct answer if the user was wrong */}
            {!ans.isCorrect && (
              <p>
                ✅ <strong>Correct Answer:</strong>{" "}
                {ans.options[ans.correctIndex]}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Button to go back and restart quiz */}
      <button onClick={() => navigate("/")} style={styles.restartBtn}>
        🔁 Restart Quiz
      </button>
    </div>
  );
}

// Inline styles for the Results component
const styles = {
  container: {
    maxWidth: "720px",
    margin: "60px auto",
    padding: "40px",
    background: "#ffffff",
    borderRadius: "18px",
    boxShadow: "0 10px 28px rgba(0,0,0,0.1)",
    fontFamily: "system-ui, sans-serif",
    animation: "fadeIn 0.6s ease-in-out", // Add fade-in animation
  },
  heading: {
    fontSize: "1.8rem",
    fontWeight: "800",
    marginBottom: "15px",
    textAlign: "center",
    color: "#111827",
  },
  bestScore: {
    fontSize: "1.1rem",
    textAlign: "center",
    marginBottom: "25px",
    color: "#2563eb",
    fontWeight: "600",
  },
  answersList: {
    marginBottom: "25px",
  },
  answerItem: {
    padding: "16px",
    borderRadius: "12px",
    marginBottom: "15px",
    background: "#f9fafb",
    borderLeft: "6px solid #e5e7eb", // default border color
  },
  correct: {
    borderLeftColor: "#10b981", // green for correct
    background: "#ecfdf5",
  },
  wrong: {
    borderLeftColor: "#ef4444", // red for incorrect
    background: "#fef2f2",
  },
  questionText: {
    fontWeight: "600",
    marginBottom: "6px",
    color: "#1f2937",
  },
  restartBtn: {
    width: "100%",
    background: "linear-gradient(to right, #2563eb, #3b82f6)", // blue gradient
    color: "#fff",
    border: "none",
    padding: "14px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "1.05rem",
    transition: "all 0.3s ease",
  },
  noResult: {
    textAlign: "center",
    marginTop: "50px",
  },
  homeBtn: {
    marginTop: "15px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    padding: "12px 22px",
    borderRadius: "10px",
    cursor: "pointer",
  },
};

// Inject global CSS for fade-in animation (only necessary if you're not using Tailwind or external styles)
const style = document.createElement("style");
style.innerHTML = `
  .fade-in {
    animation: fadeIn 0.6s ease-in-out;
  }
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;
document.head.appendChild(style);

// Export the Results component
export default Results;
