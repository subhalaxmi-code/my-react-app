import React, { useState, useEffect } from 'react';
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState(30);
  const [hasTakenOff, setHasTakenOff] = useState(false);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning || hasTakenOff) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev === 1) {
          setHasTakenOff(true);
          setIsRunning(false);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, hasTakenOff]);

  const handleReset = () => {
    if (!hasTakenOff) {
      setTimeLeft(30);
      setIsRunning(true);
    }
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>{hasTakenOff ? 'Take Off' : `${timeLeft} seconds`}</h1>
      <button onClick={handleReset} disabled={hasTakenOff}>
        Reset
      </button>
    </div>
  );
}

export default CountdownTimer;