function DropdownChild({ value, onChange }) {
  const handleChange = (e) => {
    onChange(e.target.value);
  };

  return (
    <select value={value} onChange={handleChange}>
      <option value="react">React</option>
      <option value="redux">Redux</option>
      <option value="javascript">JavaScript</option>
    </select>
  );
}

export default DropdownChild;
