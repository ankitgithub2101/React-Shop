import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useCart } from "./CartContext";
import { ColorContext } from "../ColorPalate/ColorContext";

function Category() {
  const { category } = useParams();

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { dispatch } = useCart();
  const { color } = useContext(ColorContext);

  const [isAdding, setIsAdding] = useState({});

  const decodedCategory = decodeURIComponent(category);

  const normalizeCategory = (category) =>
    category.toLowerCase().replace(/['\s]/g, "");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await axios.get("https://fakestoreapi.com/products");

        const filtered = response.data.filter((product) => {
          const apiCategory = normalizeCategory(product.category);
          const urlCategory = normalizeCategory(decodedCategory);

          return apiCategory.startsWith(urlCategory);
        });

        setProducts(response.data);
        setFilteredProducts(filtered);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [decodedCategory]);

  const handleAddToCart = (product) => {
    if (isAdding[product.id]) return;

    setIsAdding((prevState) => ({
      ...prevState,
      [product.id]: true,
    }));

    dispatch({
      type: "ADD_TO_CART",
      payload: product,
    });

    setTimeout(() => {
      setIsAdding((prevState) => ({
        ...prevState,
        [product.id]: false,
      }));
    }, 800);
  };

  // Loading Spinner
  if (loading) {
    return (
      <div
        className="flex justify-center items-center min-h-[80vh] w-full"
        style={{ background: color }}
      >
        <div className="w-14 h-14 border-4 border-gray-200 border-t-blue-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Error Handling
  if (error) {
    return (
      <div className="text-red-600 text-center py-10 text-lg font-semibold">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="max-w-screen-xl p-8" style={{ background: color }}>
      <h2 className="text-3xl font-semibold mb-8 capitalize text-center">
        {decodedCategory} Products
      </h2>

      <div className="gap-10 flex flex-wrap justify-center max-[800px]:gap-[4px]">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                flexDirection: "column",
              }}
              className="bg-white w-[20%] max-[800px]:w-full text-center p-6 rounded-lg shadow-lg"
              key={product.id}
            >
              <div>
                <img
                  style={{ width: "100px", margin: "0 auto" }}
                  src={product.image}
                  alt={product.title}
                  className="object-contain mb-4"
                />

                <h4 className="text-lg font-semibold">{product.title}</h4>

                <p className="text-sm text-gray-600">{product.category}</p>

                <p className="text-lg font-bold text-green-600">
                  ${product.price}
                </p>
              </div>

              <div className="mt-5">
                <button
                  className={`w-50 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 max-[800px]:w-full ${
                    isAdding[product.id] ? "cursor-wait opacity-60" : ""
                  }`}
                  onClick={() => handleAddToCart(product)}
                  disabled={isAdding[product.id]}
                >
                  {isAdding[product.id] ? "Adding..." : "Add to Cart"}
                </button>
              </div>
            </div>
          ))
        ) : (
          <p>No products found in this category.</p>
        )}
      </div>
    </div>
  );
}

export default Category;
