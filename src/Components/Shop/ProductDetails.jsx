import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios'; 
import { useParams } from 'react-router-dom';
import { useCart } from './CartContext';
import { ColorContext } from '../ColorPalate/ColorContext';

function ProductDetails() {
  const { productId } = useParams(); 
  const [product, setProduct] = useState(null);
  const { dispatch } = useCart();
  const [isAdding, setIsAdding] = useState(false);
  const { color } = useContext(ColorContext);


  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(`https://fakestoreapi.com/products/${productId}`);
        setProduct(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchProductDetails();
  }, [productId]);

  const handleAddToCart = () => {
    if (isAdding) return;
    setIsAdding(true);
    dispatch({ type: 'ADD_TO_CART', payload: product });
    setTimeout(() => setIsAdding(false), 800);
  };

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="spinner-border text-primary animate-spin" role="status">
          <span className="sr-only">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-10 px-4" style={{background:color}}>
      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Product Image */}
        <div className="flex justify-center md:w-1/2">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-96 object-contain"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col space-y-4 md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-800">{product.title}</h2>
          <p className="text-sm text-gray-500">{product.category}</p>
          <p className="text-gray-700">{product.description}</p>
          <h4 className="text-2xl font-semibold text-green-600">${product.price}</h4>

          {/* Add to Cart Button */}
          <button
            className={`w-50 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 ${isAdding ? 'cursor-wait opacity-60' : ''}`}
            onClick={handleAddToCart}
            disabled={isAdding}
          >
            {isAdding ? 'Adding...' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
