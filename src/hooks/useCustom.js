import React, { useState, useEffect } from 'react';

const useCustom = ({url}) => {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch(url)
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch(console.error('error fetching data'));
  }, [url]);
  console.log(products);
  return {products };
};
export default useCustom;
