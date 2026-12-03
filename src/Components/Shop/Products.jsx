import axios from "axios";
import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import "./Products.css";
import { ColorContext } from "../ColorPalate/ColorContext";

// API function
const fetchProducts = async () => {
  const response = await axios.get("https://fakestoreapi.com/products");

  return response.data;
};

function Products() {
  const navigate = useNavigate();

  const { color } = useContext(ColorContext);

  useEffect(() => {
    document.title = "Products";
  }, []);

  const ToProductDetails = (productId) => {
    navigate(`/product-details/${productId}`);
  };

  // TanStack Query
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
    staleTime: 5000, // 5 seconds
  });

  // Loading
  if (isPending) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ height: "80vh" }}
      >
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // Error
  if (isError) {
    return (
      <div className="text-danger text-center py-5">Error: {error.message}</div>
    );
  }

  return (
    <div className="product-container" style={{ background: color }}>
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
                  style={{
                    height: "200px",
                    objectFit: "contain",
                  }}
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
