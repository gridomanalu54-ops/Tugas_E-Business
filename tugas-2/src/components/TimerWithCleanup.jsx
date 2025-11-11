import React, { useState, useEffect } from 'react';

function TimerWithCleanup() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  // useEffect untuk timer
  useEffect(() => {
    let intervalId = null;

    if (isRunning) {
      intervalId = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    }

    // Cleanup function
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isRunning]); // Dependency: isRunning

  // useEffect untuk document title
  useEffect(() => {
    document.title = `Time: ${time}s | Clicks: ${clickCount}`;
  }, [time, clickCount]); // Dependencies: time dan clickCount

  // useEffect untuk event listener
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.key === ' ') {
        setIsRunning(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    // Cleanup
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, []);

  const handleStartStop = () => {
    setIsRunning(!isRunning);
    setClickCount(prev => prev + 1);
  };

  const handleReset = () => {
    setTime(0);
    setIsRunning(false);
    setClickCount(0);
  };

  return (
    <div className="timer-container">
      <h2>Timer with useEffect</h2>
      <div className="timer-display">
        <span className="time">{time}s</span>
      </div>
      <div className="timer-controls">
        <button onClick={handleStartStop} className="btn btn-primary">
          {isRunning ? 'Stop' : 'Start'}
        </button>
        <button onClick={handleReset} className="btn btn-secondary">
          Reset
        </button>
      </div>
      <div className="stats">
        <p>Click Count: {clickCount}</p>
        <p>Press Spacebar to toggle timer</p>
      </div>
    </div>
  );
}

export default TimerWithCleanup;