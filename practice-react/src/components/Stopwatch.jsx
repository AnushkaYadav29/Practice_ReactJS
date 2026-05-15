import React, { useEffect, useState } from "react";

const Stopwatch = () => {

  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

 
  useEffect(() => {

    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    return () => clearInterval(interval);

  }, [isRunning]);

  // Start Timer
  const handleStart = () => {
    setIsRunning(true);
  };

  // Stop Timer
  const handleStop = () => {
    setIsRunning(false);
  };

  // Reset Timer
  const handleReset = () => {
    setTime(0);
    setIsRunning(false);
  };

  return (
    <div>

      <h1>Stopwatch</h1>

      <h2>{time} seconds</h2>

      <button onClick={handleStart}>
        Start
      </button>

      <button onClick={handleStop}>
        Stop
      </button>

      <button onClick={handleReset}>
        Reset
      </button>

    </div>
  );
};

export default Stopwatch;