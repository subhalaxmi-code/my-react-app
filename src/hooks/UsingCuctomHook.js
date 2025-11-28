import React from 'react';
import useCustom from './useCustom';
export default function UsingCustomHook() {
  const {products } = useCustom({ url: 'https://dummyjson.com/products' });
  return (
    <>
      <h1> product details </h1>
      <table border="1">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td> {product.id}</td>
              <td>{product.title}</td>
              <td>{product.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
