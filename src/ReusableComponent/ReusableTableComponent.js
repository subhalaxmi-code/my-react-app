import React from "react";

export default function ReusableTableComponent({ columns = [], data = [] }) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          {columns.map((col) => (
            <th  key={col.accessor}>
              {col.Header}
            </th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan={columns.length}>
              No Data
            </td>
          </tr>
        ) : (
          data.map((row, index) => (
            <tr key={index}>
              {columns.map((col) => (
                <td 
                  key={col.accessor}>
                  {col.render ? col.render(row[col.accessor], row) : row[col.accessor]}
                </td>
              ))}
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
// how to use the table

// export default function App() {
//   const columns = [
//     { Header: "ID", accessor: "id" },
//     { Header: "Name", accessor: "name" },
//     { Header: "Email", accessor: "email" },
//     { 
//       Header: "Actions", 
//       accessor: "id",
//       render: (value, row) => (
//         <button onClick={() => alert(`Clicked on ${row.name}`)}>
//           View
//         </button>
//       )
//     }
//   ];

//   const data = [
//     { id: 1, name: "John Doe", email: "john@mail.com" },
//     { id: 2, name: "Jane Smith", email: "jane@mail.com" },
//     { id: 3, name: "Sam Wilson", email: "sam@mail.com" }
//   ];

//   return (
//     <div style={{ padding: 20 }}>
//       <h2>Reusable Dynamic Table</h2>
//       <Table columns={columns} data={data} />
//     </div>
//   );
// }
