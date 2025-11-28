import React from "react";

export default function ReusableFormComponent({ fields = [], values = {}, onChange, onSubmit }) {
  const handleChange = (e, name) => {
    onChange({
      ...values,
      [name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(values);
  };

  return (
     <form onSubmit={handleSubmit}>
      {fields.map((field) => (
        <div key={field.name}>
          <label>{field.label}</label>

          <input
            type={field.type}
            placeholder={field.placeholder}
            value={values[field.name] || ""}
            onChange={(e) => handleChange(e, field.name)}
          />
        </div>
      ))}

      <button type="submit">
        Submit
      </button>
    </form>
  );
}
// using it in app
// import React, { useState } from "react";
// import ReusableFormComponent from "./DynamicForm";

// export default function App() {
//   const [formValues, setFormValues] = useState({});

//   const formFields = [
//     { label: "Name", name: "name", type: "text", placeholder: "Enter name" },
//     { label: "Email", name: "email", type: "email", placeholder: "Enter email" },
//     { label: "Password", name: "password", type: "password", placeholder: "Enter password" }
//   ];

//   const handleSubmit = (data) => {
//     alert("Submitted:\n" + JSON.stringify(data, null, 2));
//   };

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Reusable Dynamic Form</h2>

//       <DynamicForm
//         fields={formFields}
//         values={formValues}
//         onChange={setFormValues}
//         onSubmit={handleSubmit}
//       />
//     </div>
//   );
// }
