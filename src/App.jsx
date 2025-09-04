// Import necessary components from react-router-dom for client-side routing
import { Routes, Route } from "react-router-dom";

// Import the Home page component
import Home from "./components/Home";

// Import the Quiz page component
import Quiz from "./components/Quiz";

// Import the Results page component
import Results from "./components/Results";

// Define the main App component
function App() {
  return (
    // Outer container that fills the entire screen height, applies a gradient background,
    // and centers its content both vertically and horizontally with padding
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
      
      {/* Inner container that wraps the app content with a white background, rounded corners,
          shadow for depth, padding, and a max width to center it on larger screens */}
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-2xl p-8">

        {/* Define application routes using <Routes> from react-router-dom */}
        <Routes>
          {/* Route for the home page, rendered when the path is "/" */}
          <Route path="/" element={<Home />} />
          
          {/* Route for the quiz page, rendered when the path is "/quiz" */}
          <Route path="/quiz" element={<Quiz />} />

          {/* Route for the results page, rendered when the path is "/results" */}
          <Route path="/results" element={<Results />} />
        </Routes>

      </div>
    </div>
  );
}

// Export the App component so it can be used in other parts of the application
export default App;
