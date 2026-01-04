import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from './CartContext';
import { ColorContext } from '../ColorPalate/ColorContext';

const Cart = () => {
  const { cart, dispatch } = useCart();
  const navigate = useNavigate();
  const { color } = useContext(ColorContext);

  useEffect(() => {
    document.title = 'Cart';
  }, []);

  const totalAmount = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const formattedTotalAmount = totalAmount.toFixed(2);

  const handleRemoveFromCart = (id) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: { id } });
  };

  const formatPrice = (price) => price.toFixed(2);

  const handleProceedToCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="container mx-auto py-10 px-4" style={{background:color}}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-semibold text-center mb-8">Shopping Cart</h2>

        {cart.length === 0 ? (
          <p className="text-center text-gray-600">Your cart is empty.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cart.map((item) => (
                <div className="bg-white rounded-lg shadow-md overflow-hidden" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-contain p-4"
                  />
                  <div className="p-4 text-center">
                    <h5 className="text-lg font-semibold text-gray-800">{item.title}</h5>
                    <p className="text-sm text-gray-500">Price: ${formatPrice(item.price)}</p>
                    <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                    <p className="text-sm font-bold text-gray-900">Total: ${formatPrice(item.price * item.quantity)}</p>
                    <button
                      className="w-full mt-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition duration-200"
                      onClick={() => handleRemoveFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <h3 className="text-xl font-semibold text-gray-800">Total Amount: ${formattedTotalAmount}</h3>
              <button
                className="mt-4 py-3 px-6 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-200"
                onClick={handleProceedToCheckout}
                disabled={cart.length === 0}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
