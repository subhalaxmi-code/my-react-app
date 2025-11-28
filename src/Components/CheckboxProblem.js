import React, { useState, useEffect } from "react";

export default function CheckBoxProblem() {
  const total = 6;
  const [checkedBoxes, setCheckedBoxes] = useState(Array(total).fill(false));

  useEffect(() => {
    const checkedCount = checkedBoxes.filter(Boolean).length;

    // If half or more are selected, check all
    if (checkedCount >= total / 2 && checkedCount !== total) {
      setCheckedBoxes(Array(total).fill(true));
    }
  }, [checkedBoxes]);

  const handleChange = (index) => {
    setCheckedBoxes((prev) => {
      const updated = [...prev];
      updated[index] = !updated[index];
      return updated;
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h3>Auto Check When Half Selected</h3>
      {checkedBoxes.map((isChecked, index) => (
        <div key={index}>
          <label>
            <input
              type="checkbox"
              checked={isChecked}
              onChange={() => handleChange(index)}
              style={{ accentColor: "blue", marginRight: "8px" }}
            />
            Checkbox {index + 1}
          </label>
        </div>
      ))}
    </div>
  );
}