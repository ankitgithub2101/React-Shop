// payload is used as a way to pass the 
// necessary data to the reducer when an action is dispatched.

// action.payload is the product object, and it's used 
// to find an existing item in the cart or add a new item.
import React, { useReducer } from 'react';

const initialState = [];

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.find(item => item.id === action.payload.id);
      if (existing) {
        return state.map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...state, { ...action.payload, quantity: 1 }];
      }
    }

    case 'REMOVE_ITEM': {
      return state
        .map(item =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter(item => item.quantity > 0);
    }

    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
};

const EX2 = () => {
  const [cart, dispatch] = useReducer(cartReducer, initialState);
    
  // Multiple products
  const products = [
    { id: 1, name: 'React T-Shirt', price: 20 },
    { id: 2, name: 'Vue Mug', price: 10 },
    { id: 3, name: 'Angular Cap', price: 15 },
  ];

  return (
    <div className="">
      <h2> Shopping Cart</h2>

      {products.map(product => (
        <div key={product.id} style={{ marginBottom: '10px' }}>
          <strong>{product.name}</strong> - ${product.price}
          <button className='bg-green-500 p-[5px]'
            onClick={() => dispatch({ type: 'ADD_ITEM', payload: product })}
            style={{ marginLeft: '10px' }}
          >
            Add
          </button>

          <button className='bg-red-600'
            onClick={() =>
              dispatch({ type: 'REMOVE_ITEM', payload: { id: product.id } })
            }
            style={{ marginLeft: '10px' }}
            disabled={!cart.find(item => item.id === product.id)}
          >
            Remove One
          </button>
        </div>
      ))}

      <button className='bg-yellow-600'
        onClick={() => dispatch({ type: 'CLEAR_CART' })}
        style={{ marginTop: '20px' }}
        disabled={cart.length === 0}
      >
        Clear Cart
      </button>

      <div style={{ marginTop: '20px' }}>
        <h4> Cart Items:</h4>
        {cart.length === 0 ? (
          <p>Cart is empty.</p>
        ) : (
          <ul>
            {cart.map(item => (
              <li key={item.id}>
                {item.name} — ${item.price} × {item.quantity} = $
                {(item.price * item.quantity).toFixed(2)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default EX2;
