import React, { useState, useEffect } from 'react';
const FetchUrl = () => {
  const [results, setResults] = useState([]);
  const [page, setPage] = useState(0);
  const limit = 10;
useEffect(() => {
    const offset = page * limit;
    fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`)
      .then((res) => res.json())
      .then((data) => setResults(data.results))
      .catch((err) => console.error('Fetch error:', err));

  }, [page]);

  const handlePrev = () => {
     if (page > 0) setPage((prev) => prev - 1);
  };
const handleNext = () => {
   setPage((prev) => prev + 1);

  };
return (
    <>
      <h2> Results</h2>
       <div style={{ display: 'flex', justifyContent: 'center' }}>
        <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>URL</th>
          </tr>
        </thead>
        <tbody>
          {results.map((result, index) => (
            <tr key={index}>
              <td>{result.name}</td>
              <td>{result.url}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
       {/* Pagination Controls */}
      <div style={{ marginTop: '1rem' }}>
        <button onClick={handlePrev} disabled={page === 0}>
          Prev
        </button>
        <span style={{ margin: '0 1rem' }}>Page: {page + 1}</span>
        <button onClick={handleNext} disabled={results.length < limit}>
          Next
        </button>
      </div>
    </>
  );
};
export default FetchUrl;
