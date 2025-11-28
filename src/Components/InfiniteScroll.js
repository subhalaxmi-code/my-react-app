import React, { useState } from 'react';

const InfiniteScroll = () => {
  const [items, setItems] = useState(Array.from({ length: 10 }, (_, i) => `Item ${i + 1}`));

  const loadMore = () => {
    const nextItems = Array.from({ length: 10 }, (_, i) => `Item ${items.length + i + 1}`);
    setItems((prev) => [...prev, ...nextItems]);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Simple Scroll Demo</h2>
      <ul>
        {items.map((item, index) => (
          <li key={index} style={{ margin: '10px 0' }}>{item}</li>
        ))}
      </ul>
      <button onClick={loadMore}>Load More</button>
    </div>
  );
};

export default InfiniteScroll;
