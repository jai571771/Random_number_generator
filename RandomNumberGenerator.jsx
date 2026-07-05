import React, { useState } from 'react';
import './RandomNumberGenerator.css';

/**
 * RandomNumberGenerator Component
 * 
 * Demonstrates:
 * 1. useState: Managing component-level state.
 * 2. Event Handling: Binding a click handler to a button.
 * 3. Conditional Rendering: Displaying different UI based on state.
 */
function RandomNumberGenerator() {
  // 1. STATE: We use useState to keep track of the generated random number.
  // The initial state is null, indicating that no number has been generated yet.
  const [number, setNumber] = useState(null);

  // 2. EVENT HANDLER: This function is triggered when the button is clicked.
  // It generates a random integer between 1 and 100 (inclusive) and updates the state.
  const generateNumber = () => {
    // Math.random() generates a decimal between 0 (inclusive) and 1 (exclusive)
    // Math.random() * 100 generates a decimal between 0 and 99.999...
    // Math.floor() rounds it down to an integer between 0 and 99
    // Adding 1 shifts the range to 1 and 100 (inclusive)
    const randomNum = Math.floor(Math.random() * 100) + 1;
    
    // Update our React state with the new random number.
    // This triggers a re-render of the component to display the new value.
    setNumber(randomNum);
  };

  return (
    <div className="generator-container">
      <div className="generator-card">
        <h1 className="title">Random Number Generator</h1>
        
        {/* DISPLAY SECTION */}
        <div className="display-area">
          {/* 3. CONDITIONAL RENDERING: 
              We check if 'number' is null. If it is, we show a placeholder message.
              Otherwise, we render the generated number inside a styled element. */}
          {number === null ? (
            <p className="placeholder">No number generated yet</p>
          ) : (
            <h2 className="result">{number}</h2>
          )}
        </div>

        {/* 2. EVENT BINDING: 
            We attach the generateNumber event handler to the button's onClick event. */}
        <button className="generate-btn" onClick={generateNumber}>
          Generate Random Number
        </button>
      </div>
    </div>
  );
}

export default RandomNumberGenerator;
