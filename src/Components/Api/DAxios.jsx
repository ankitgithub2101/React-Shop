// npm i axios
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './DataAxios.css';

function DAxios() {
  const [product, setProduct] = useState([]);
  const [error, setError] = useState("");
  const [visibleId, setVisibleId] = useState(null);

  useEffect(() => {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setProduct(res.data))
      .catch(err => setError(err.message));
  }, []);

  function toggleDescription(id) {
    setVisibleId(prevId => (prevId === id ? null : id));
  };

  return (
    <div>
      {error && <p>Error: {error}</p>}
      <h1>Fetch Data</h1>
      <div className="product-list">
        {product.length > 0 ? (
          product.map((item) => (
            <div className="product-card" key={item.id}>
              <img style={{ width: "200px" }} src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
              <p>${item.price}</p>
              <button className="product-btn">Buy</button>

              {visibleId === item.id && <p>{item.description}</p>}
              <button className='product-btn' onClick={() => toggleDescription(item.id)}>
                {visibleId === item.id ? 'Hide' : 'Show'} Description
              </button>
            </div>
          ))
        ) : (
          <p>No products available.</p>
        )}
      </div>
    </div>
  );
}

export default DAxios;
