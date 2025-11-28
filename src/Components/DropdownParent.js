import { useState } from "react";
import DropdownChild from "./DropdownChild";

function DropdownParent() {
  const [selected, setSelected] = useState("react");

  return (
    <div>
      <h1>Choose a Topic</h1>
      <DropdownChild value={selected} onChange={setSelected} />
      <p>You selected: {selected}</p>
    </div>
  );
}

export default DropdownParent;
