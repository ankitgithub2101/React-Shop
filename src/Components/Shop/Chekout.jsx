import React, { useEffect, useState } from 'react';
import { useCart } from './CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  useEffect(() => {
    document.title = 'Checkout';
  }, []);

  const { cart, dispatch } = useCart();
  const [userInfo, setUserInfo] = useState({
    name: '',
    email: '',
    address: '',
    paymentDetails: {
      cardNumber: '',
      expiryDate: '',
      cvv: '',
    },
  });

  const [errors, setErrors] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
  });

  const navigate = useNavigate();
  const totalAmount = cart.reduce((total, item) => total + item.price * item.quantity, 0);
  const formattedTotalAmount = totalAmount.toFixed(2);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('paymentDetails')) {
      const field = name.split('.')[1];
      setUserInfo((prevState) => ({
        ...prevState,
        paymentDetails: {
          ...prevState.paymentDetails,
          [field]: value,
        },
      }));
    } else {
      setUserInfo((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const validateForm = () => {
    let formIsValid = true;
    let errors = {};

    const cardNumber = userInfo.paymentDetails.cardNumber.replace(/\s+/g, '');
    if (cardNumber.length < 12) {
      errors.cardNumber = 'Card number must be at least 12 digits.';
      formIsValid = false;
    }

    const expiryDate = userInfo.paymentDetails.expiryDate;
    const expiryDatePattern = /^(0[1-9]|1[0-2])\/\d{2}$/;
    if (!expiryDatePattern.test(expiryDate)) {
      errors.expiryDate = 'Expiry date must be in MM/YY format.';
      formIsValid = false;
    }

    const cvv = userInfo.paymentDetails.cvv;
    if (!/^\d{3}$/.test(cvv)) {
      errors.cvv = 'CVV must be exactly 3 digits.';
      formIsValid = false;
    }

    setErrors(errors);
    return formIsValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    dispatch({ type: 'CLEAR_CART' });
    // Navigate to success page
    navigate('/order-success', {
      state: {
        userInfo,
        cart,
        totalAmount: formattedTotalAmount,
      },
    });
  };

  return (
    <div className="container mx-auto py-10 px-4">
      <h2 className="text-3xl font-semibold text-center mb-8">Checkout</h2>

      {cart.length === 0 ? (
        <div className="alert alert-warning text-center p-4 rounded-md bg-yellow-100 text-yellow-800">
          Your cart is empty. Please add some items before checking out.
        </div>
      ) : (
        <>
          <h4 className="text-xl font-semibold mb-3">Review Your Order</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-5">
            {cart.map((item) => (
              <div className="bg-white rounded-lg shadow-md p-4" key={item.id}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-contain mb-4"
                />
                <h5 className="text-lg font-semibold text-gray-800">{item.title}</h5>
                <p className="text-sm text-gray-500">Price: ${item.price}</p>
                <p className="text-sm text-gray-500">Quantity: {item.quantity}</p>
                <p className="text-sm font-bold text-gray-900">
                  Total: ${(item.price * item.quantity).toFixed(2)}
                </p>
              </div>
            ))}
          </div>

          <h4 className="text-xl font-semibold mb-3">Total Amount: ${formattedTotalAmount}</h4>

          <h4 className="text-xl font-semibold mt-5 mb-3">Billing Information</h4>
          <form onSubmit={handleSubmit}>
            <div className="flex flex-wrap -mx-4 mb-6">
              <div className="w-full md:w-1/3 px-4 mb-4">
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  name="name"
                  className="w-full mt-2 p-3 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  value={userInfo.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="w-full md:w-1/3 px-4 mb-4">
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  name="email"
                  className="w-full mt-2 p-3 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  value={userInfo.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="w-full md:w-1/3 px-4 mb-4">
                <label className="block text-sm font-medium text-gray-700">Address</label>
                <textarea
                  name="address"
                  className="w-full mt-2 p-3 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  rows="3"
                  value={userInfo.address}
                  onChange={handleInputChange}
                  required
                />
              </div>
            </div>

            <h4 className="text-xl font-semibold mt-5 mb-3">Payment Details</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-700">Card Number</label>
                <input
                  type="text"
                  name="paymentDetails.cardNumber"
                  className="w-full mt-2 p-3 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  value={userInfo.paymentDetails.cardNumber}
                  onChange={handleInputChange}
                  required
                  maxLength={16}
                />
                {errors.cardNumber && (
                  <small className="text-red-500">{errors.cardNumber}</small>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Expiry Date</label>
                <input
                  type="text"
                  name="paymentDetails.expiryDate"
                  className="w-full mt-2 p-3 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  value={userInfo.paymentDetails.expiryDate}
                  onChange={handleInputChange}
                  placeholder="MM/YY"
                  required
                />
                {errors.expiryDate && (
                  <small className="text-red-500">{errors.expiryDate}</small>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">CVV</label>
                <input
                  type="text"
                  name="paymentDetails.cvv"
                  className="w-full mt-2 p-3 border rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                  value={userInfo.paymentDetails.cvv}
                  onChange={handleInputChange}
                  required
                  maxLength={3}
                />
                {errors.cvv && <small className="text-red-500">{errors.cvv}</small>}
              </div>
            </div>

            <div className="text-center mt-6">
              <button
                type="submit"
                className="px-6 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700 transition duration-200"
              >
                Submit Order
              </button>
            </div>
          </form>
        </>
      )}
    </div>
  );
};

export default Checkout;
