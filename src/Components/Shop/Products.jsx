import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Products.css';
import { ColorContext } from '../ColorPalate/ColorContext';

function Products() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { color } = useContext(ColorContext);


  useEffect(() => {
    document.title = "Products";
  }, []);

  const ToProductDetails = (productId) => {
    navigate(`/product-details/${productId}`);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setData(response.data);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // loading spinner
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '80vh' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) return <div className="text-danger text-center py-5">Error: {error}</div>;

  return (
    <div className="product-container" style={{background:color}}>
      <div className="container">
        <h2>Products</h2>
        <div className="product-list">
          {data.map((item) => (
            <div className="product-card" key={item.id}>
              <div className="position-relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="product-image"
                  style={{ height: '200px', objectFit: 'contain' }}
                />
              </div>
              <div className="product-body">
                <h5 className="product-title">{item.title}</h5>
                <p className="product-price">${item.price}</p>
                <button
                  onClick={() => ToProductDetails(item.id)}
                  className="product-btn"
                >
                  Buy
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Products;
