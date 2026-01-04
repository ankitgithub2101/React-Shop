// CartContext.js
import React, { createContext, useContext, useReducer } from 'react';
import cartReducer from './CartReducer';

const CartContext = createContext();

// Custom hook to access the cart context
export function useCart() {
  return useContext(CartContext);
}

// CartProvider component to wrap the app and provide cart state
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);  // Initialize cart as an empty array

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export default CartContext;
