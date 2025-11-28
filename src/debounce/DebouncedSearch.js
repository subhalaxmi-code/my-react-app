import React, { useState, useEffect } from "react";
const mockUsers = [
  { id: 1, name: "Alice Johnson" },
  { id: 2, name: "Bob Smith" },
];
function DebouncedSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
useEffect(() => {
    const timeout = setTimeout(() => {
      console.log("Debounced search triggered for:", query);
      if (query) {
        const filtered = mockUsers.filter((user) =>
          user.name.toLowerCase().includes(query.toLowerCase())
        );
        setResults(filtered);
      } else {
        setResults([]);
      }
    }, 500);
    return () => {
      console.log("Cleanup: cleared timeout for query:", query);
      clearTimeout(timeout);
    };
  }, [query]);
return (
    <div>
      <input
        placeholder="Search user..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {results.map((r) => (
          <li key={r.id}>{r.name}</li>
        ))}
      </ul>
    </div>
  );
}
export default DebouncedSearch;
