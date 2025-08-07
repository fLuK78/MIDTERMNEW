import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", link: "/" },
    { name: "Location", link: "/location" },
    { name: "Contact", link: "/contact" },
  ];

  return (
    <header className="bg-gradient-to-r from-cyan-800 to-sky-400 text-white p-4 relative z-50">
      <div className="container mx-auto py-2">
        <div className="flex items-center justify-between">

          <div className="flex items-center">
            <img
              src="/images/Newlogo.png"
              alt="Seafood Explorer Logo"
              className="inline-block mr-3 w-20 h-auto"
            />
            <h1 className="text-2xl font-bold">Tourism And Seafood</h1>
          </div>

          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <Link
                key={item.name}
                to={item.link}
                className="text-lg py-2 hover:text-gray-300 transition-all duration-300 font-semibold hover:underline"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <button
            className="lg:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={
                  isMenuOpen
                    ? "M6 18L18 6M6 6l12 12"
                    : "M4 6h16M4 12h16M4 18h16"
                }
              />
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden transition-all duration-300 ease-in-out overflow-hidden ${
          isMenuOpen ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
        }`}
      >
        <nav className="from-cyan-800 to-sky-400 p-4 rounded-lg shadow-lg">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              className="block text-lg py-2 hover:text-gray-200 font-semibold"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;
