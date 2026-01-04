import React, { useContext, useEffect, useState, useRef } from "react";

import { NavLink } from "react-router-dom";
import { ColorContext } from "./ColorPalate/ColorContext";
import { useCart } from "./Shop/CartContext";

function Navbar() {
  const { changeColor, selectedColor } = useContext(ColorContext);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { cart } = useCart();
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    setCartCount(totalItems);
  }, [cart]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }

    // Attach the listener
    document.addEventListener("mousedown", handleClickOutside);

    // Clean up the listener
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  function handleColorChange(newColor) {
    changeColor(newColor);
    setDropdownOpen(false); // close dropdown after choosing
  }

  const colors = [
    { name: "White", value: "white" },
    { name: "Blue", value: "lightblue" },
    { name: "Green", value: "lightgreen" },
    { name: "Pink", value: "lightpink" },
    { name: "Yellow", value: "lightyellow" },
  ];

  return (
    <nav className="bg-white border-gray-200 dark:bg-gray-900">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a
          href="https://flowbite.com/"
          className="flex items-center space-x-3 rtl:space-x-reverse"
        >
          <img
            src="https://flowbite.com/docs/images/logo.svg"
            className="h-8"
            alt="Flowbite Logo"
          />
          <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
            My Shop
          </span>
        </a>

        <button
          data-collapse-toggle="navbar-default"
          type="button"
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
          aria-controls="navbar-default"
          aria-expanded="false"
        >
          <span className="sr-only">Open main menu</span>
          <svg
            className="w-5 h-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 17 14"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M1 1h15M1 7h15M1 13h15"
            />
          </svg>
        </button>

        <div className="hidden w-full md:block md:w-auto" id="navbar-default">
          <ul
            className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 
            md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0 md:border-0 md:bg-white 
            dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700"
          >
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `block py-2 px-3 rounded-sm md:p-0 text-white ${
                    isActive
                      ? "text-blue-400 underline underline-offset-8"
                      : "text-white"
                  }`
                }
              >
                Home
              </NavLink>
            </li>
            {/* <li>
              <NavLink 
                to="/about" 
                className={({ isActive }) =>
                  `block py-2 px-3 rounded-sm md:text-white md:p-0 ${
                    isActive 
                      ? 'text-blue-700 dark:text-blue-500 underline underline-offset-8' 
                      : 'text-gray-900 '
                  }`
                }
              >
                About
              </NavLink>
            </li> */}

            <li>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `block py-2 px-3 rounded-sm md:p-0 text-white ${
                    isActive
                      ? "text-blue-400 underline underline-offset-8"
                      : "text-white"
                  }`
                }
              >
                Products
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/cart"
                className={({ isActive }) =>
                  `block py-2 px-3 rounded-sm md:p-0 text-white ${
                    isActive
                      ? "text-blue-400 underline underline-offset-8"
                      : "text-white"
                  }`
                }
              >
                Cart ({cartCount})
              </NavLink>
            </li>

            {/*dropdown for color palate */}
            <li className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="block py-2 px-3 rounded-sm text-white md:p-0"
              >
                Colors
              </button>

              {dropdownOpen && (
                <ul className="absolute right-0 mt-2 w-32 bg-white border rounded shadow-lg dark:bg-gray-700">
                  {colors.map((c) => (
                    <li key={c.value}>
                      <button
                        onClick={() => handleColorChange(c.value)}
                        className={`block w-full text-left px-4 py-2 hover:bg-gray-100 ${
                          selectedColor === c.value
                            ? "font-bold text-blue-600 underline"
                            : ""
                        }`}
                      >
                        {c.name}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
