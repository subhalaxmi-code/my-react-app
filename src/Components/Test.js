import React, { useState } from "react";

export default function CounterAdvanced() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [max, setMax] = useState(20);

  const increment = () => {setCount((c) => c + 1)}
  const decrement = () => {setCount((c) => c - 1)}
  const reset = () => {setCount(0)}

  const atMin = count === 0;
  const atMax = count + step > max;

  return (
    <div style={{ maxWidth: 360 }}>
      <p>Count: {count} / {max}</p>

      <label>
        Step:{" "}
        <input
          type="number"
          min={1}
          value={step}
          onChange={e => setStep(e.target.value)}
        />
      </label>

      <label style={{ marginLeft: 12 }}>
        Max:{" "}
        <input
          type="number"
          min={1}
          value={max}
          onChange={e => setMax(e.target.value)}
        />
      </label>

      <div style={{ marginTop: 8 }}>
        <button onClick={decrement} disabled={atMin}>Decrement</button>
        <button onClick={increment} disabled={atMax} style={{ marginLeft: 8 }}>Increment</button>
        <button onClick={reset} style={{ marginLeft: 8 }}>Reset</button>
      </div>
      {count === 20 && (<p>you react max!</p>)}
    </div>
  );
}
