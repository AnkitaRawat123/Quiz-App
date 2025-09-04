import React from 'react'                         // Import React library
import ReactDOM from 'react-dom/client'          // Import ReactDOM for rendering React elements to the DOM
import { BrowserRouter } from 'react-router-dom' // Import BrowserRouter to enable client-side routing
import App from './App'                           // Import the main App component
import './index.css'                              // Import global CSS styles

// Create root and render the React app into the DOM element with id 'root'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* Wrap the app with BrowserRouter to enable routing */}
    <BrowserRouter>
      {/* Render the main App component */}
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
