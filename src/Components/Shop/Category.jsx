// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { useParams } from 'react-router-dom';
// import { useCart } from './CartContext';

// function Category() {
//   const { category } = useParams();  // Get the category from the URL
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const { dispatch } = useCart();
//   const [isAdding, setIsAdding] = useState(null); // Track which product is being added

//   // Decode and normalize the category to match both `men` and `men's clothing`
//   const decodedCategory = decodeURIComponent(category);

//   // Normalize category by removing spaces and apostrophes
//   const normalizeCategory = (category) => category.toLowerCase().replace(/['\s]/g, '');

//   useEffect(() => {
//     console.log('Decoded Category:', decodedCategory);

//     // Fetch all products from the API
//     axios.get('https://fakestoreapi.com/products')
//       .then(response => {
//         console.log('API Response:', response.data);

//         // Filter products based on partial match
//         const filtered = response.data.filter(product => {
//           const apiCategory = normalizeCategory(product.category);
//           const urlCategory = normalizeCategory(decodedCategory);

//           console.log(`Normalized API Category: "${apiCategory}"`);
//           console.log(`Normalized URL Category: "${urlCategory}"`);

//           // Match URL category (men, women) with the start of the full category name
//           return apiCategory.startsWith(urlCategory);
//         });

//         setProducts(response.data);  // Store all products
//         setFilteredProducts(filtered);  // Store filtered products
//       })
//       .catch(error => console.error('Error fetching products:', error));
//   }, [decodedCategory]);

//   const handleAddToCart = (product) => {
//     if (isAdding) return;  // Prevent adding more than one product at once
//     setIsAdding(true);
//     dispatch({ type: 'ADD_TO_CART', payload: product });

//     // Delay to reset the button state
//     setTimeout(() => setIsAdding(false), 800);
//   };

//   return (
//     <div className="max-w-screen-xl p-8">
//       <h2 className="text-3xl font-semibold mb-8 capitalize">{decodedCategory} Products</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {filteredProducts.length > 0 ? (
//           filteredProducts.map(product => (
//             <div className="bg-white p-6 rounded-lg shadow-lg" key={product.id}>
//               <img src={product.image} alt={product.title} className="w-full h-48 object-contain mb-4" />
//               <h4 className="text-lg font-semibold">{product.title}</h4>
//               <p className="text-sm text-gray-600">{product.category}</p>
//               <p className="text-lg font-bold text-green-600">${product.price}</p>
//               <button
//                 className={`w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 ${isAdding ? 'cursor-wait opacity-60' : ''}`}
//                 onClick={() => handleAddToCart(product)}
//                 disabled={isAdding}
//               >
//                 {isAdding ? 'Adding...' : 'Add to Cart'}
//               </button>
//             </div>
//           ))
//         ) : (
//           <p>No products found in this category.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Category;

// no error code
import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useCart } from "./CartContext";
import { ColorContext } from "../ColorPalate/ColorContext";

function Category() {
  const { category } = useParams(); // Get the category from the URL
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const { dispatch } = useCart();
  const { color } = useContext(ColorContext);

  // Track loading state for each product (newly added state)
  const [isAdding, setIsAdding] = useState({}); // object is used to track each product

  // Decode and normalize the category to match both `men` and `men's clothing`
  const decodedCategory = decodeURIComponent(category);

  // Normalize category by removing spaces and apostrophes
  const normalizeCategory = (category) =>
    category.toLowerCase().replace(/['\s]/g, "");

  useEffect(() => {
    // console.log('Decoded Category:', decodedCategory);

    // fetch all products from the API
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        // console.log("API Response:", response.data);

        // Filter products based on partial match
        const filtered = response.data.filter((product) => {
          const apiCategory = normalizeCategory(product.category);
          const urlCategory = normalizeCategory(decodedCategory);

          // console.log(`Normalized API Category: "${apiCategory}"`);
          // console.log(`Normalized URL Category: "${urlCategory}"`);

          // Match URL category (men, women) with the start of the full category name
          return apiCategory.startsWith(urlCategory);
        });

        setProducts(response.data); // Store all products
        setFilteredProducts(filtered); // Store filtered products
      })
      .catch((error) => console.error("Error fetching products:", error));
  }, [decodedCategory]);

  const handleAddToCart = (product) => {
    // Check if the product is already being added (newly added condition)
    if (isAdding[product.id]) return; // Prevent double-click on the same product

    // Set loading state for this specific product (newly added state management)
    setIsAdding((prevState) => ({ ...prevState, [product.id]: true })); // Mark product as being added

    dispatch({ type: "ADD_TO_CART", payload: product });

    // Reset the loading state for this product after a delay
    setTimeout(() => {
      setIsAdding((prevState) => ({ ...prevState, [product.id]: false })); // Reset the product's adding state after 800ms
    }, 800);
  };

  return (
    <div className="max-w-screen-xl p-8" style={{ background: color }}>
      {/* title like mens products,womens etc */}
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
                {/* add to Cart Button */}
                <button
                  className={`w-50 py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-200 max-[800px]:w-full ${isAdding[product.id] ? "cursor-wait opacity-60" : ""}`}
                  onClick={() => handleAddToCart(product)}
                  disabled={isAdding[product.id]} // Disable button if this product is being added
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
