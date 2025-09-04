// Import React hooks
import { useEffect, useState } from "react";

// Import routing utilities from react-router-dom
import { useNavigate, useLocation } from "react-router-dom";

// Import the questions data
import allQuestions from "../data/questions.json";

// Define the Quiz component
function Quiz() {
  // Hook to programmatically navigate to another route
  const navigate = useNavigate();

  // Access the router location state (used to get the selected difficulty)
  const { state } = useLocation();

  // Use "easy" difficulty as fallback if none is passed
  const difficulty = state?.difficulty || "easy";

  // Local state for:
  const [questions, setQuestions] = useState([]);       // Loaded questions
  const [current, setCurrent] = useState(0);             // Current question index
  const [selected, setSelected] = useState(null);        // Selected answer index
  const [answers, setAnswers] = useState([]);            // Collected answers with result
  const [timeLeft, setTimeLeft] = useState(30);          // Countdown timer

  // Load questions based on selected difficulty
  useEffect(() => {
    let filtered = allQuestions[difficulty] || [];

    // Fallback to "easy" questions if none found
    if (filtered.length === 0) {
      filtered = allQuestions["easy"];
    }

    // Save filtered questions to state
    setQuestions(filtered);
  }, [difficulty]);

  // Countdown timer logic
  useEffect(() => {
    if (timeLeft === 0) {
      handleNext(); // Auto move to next question when time runs out
      return;
    }

    // Decrease timer every second
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);

    // Cleanup the timer on re-render
    return () => clearTimeout(timer);
  }, [timeLeft]);

  // If no questions are available, show a warning
  if (questions.length === 0) return <p>⚠️ No questions found.</p>;

  // Get current question
  const question = questions[current];

  // Calculate quiz progress percentage
  const progress = ((current + 1) / questions.length) * 100;

  // Handler for moving to next question or result page
  const handleNext = () => {
    // Prevent proceeding without selecting an answer
    if (selected === null) return;

    // Check if the selected answer is correct
    const isCorrect = selected === question.correctIndex;

    // Save the current answer result
    setAnswers([...answers, { ...question, selected, isCorrect }]);

    // Reset selected answer and timer for next question
    setSelected(null);
    setTimeLeft(30);

    // If more questions remain, move to next
    if (current + 1 < questions.length) {
      setCurrent(current + 1);
    } else {
      // If it's the last question, go to results page with all answers
      navigate("/results", {
        state: { answers: [...answers, { ...question, selected, isCorrect }] },
      });
    }
  };

  // Component rendering
  return (
    <div style={styles.container} className="fade-in">
      {/* Progress Text */}
      <p style={styles.progressText}>
        Question {current + 1} of {questions.length}
      </p>

      {/* Progress Bar */}
      <div style={styles.progressBarContainer}>
        <div style={{ ...styles.progressBar, width: `${progress}%` }}></div>
      </div>

      {/* Timer countdown display */}
      <p style={styles.timer}>⏳ {timeLeft}s left</p>

      {/* Question text */}
      <h2 style={styles.questionHeading}>{question.question}</h2>

      {/* List of options as buttons */}
      <div style={styles.optionsContainer}>
        {question.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => setSelected(idx)} // Save selected option
            style={{
              ...styles.optionBtn,
              ...(selected === idx ? styles.optionSelected : {}), // Highlight selected option
            }}
            aria-label={`Option ${idx + 1}: ${opt}`}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Next or Finish button */}
      <button
        onClick={handleNext}
        disabled={selected === null} // Disable if no option is selected
        style={{
          ...styles.nextBtn,
          ...(selected === null ? styles.disabledBtn : {}),
        }}
      >
        {current + 1 < questions.length ? "Next ➡️" : "Finish 🎉"}
      </button>
    </div>
  );
}

// Inline styles used throughout the Quiz component
const styles = {
  container: {
    maxWidth: "650px",
    margin: "60px auto",
    padding: "40px",
    background: "#ffffff",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
    textAlign: "center",
    fontFamily: "system-ui, sans-serif",
  },
  progressText: {
    textAlign: "left",
    marginBottom: "8px",
    color: "#374151",
    fontWeight: "500",
  },
  timer: {
    margin: "10px 0",
    fontWeight: "600",
    color: "#ef4444", // red for urgency
  },
  progressBarContainer: {
    width: "100%",
    background: "#f3f4f6",
    borderRadius: "10px",
    height: "10px",
    marginBottom: "25px",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    background: "linear-gradient(to right, #2563eb, #3b82f6)", // blue gradient
    transition: "width 0.4s ease-in-out",
  },
  questionHeading: {
    fontSize: "1.6rem",
    fontWeight: "700",
    marginBottom: "12px",
    color: "#1f2937",
  },
  questionText: {
    fontSize: "1.15rem",
    marginBottom: "30px",
    color: "#374151",
  },
  optionsContainer: {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
  },
  optionBtn: {
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    background: "#fff",
    cursor: "pointer",
    fontSize: "1rem",
    fontWeight: "500",
    color: "#1f2937",
    transition: "all 0.3s ease",
  },
  optionSelected: {
    background: "linear-gradient(to right, #2563eb, #3b82f6)",
    color: "#fff",
    border: "none",
    transform: "scale(1.02)",
  },
  nextBtn: {
    marginTop: "30px",
    width: "100%",
    padding: "14px",
    borderRadius: "12px",
    border: "none",
    background: "linear-gradient(to right, #10b981, #059669)", // green gradient
    color: "#fff",
    fontSize: "1.1rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
  },
  disabledBtn: {
    background: "#9ca3af", // gray
    cursor: "not-allowed",
  },
};

// Export the Quiz component as default
export default Quiz;
