// Header.js
import React from "react";
import { ShoppingCart } from "lucide-react";
import { useCart } from "../Context/CartContext";

const Header = ({ currentPage, setCurrentPage }) => {
  // Get cart count from context
  const { getCartItemsCount } = useCart();

  const cartItemsCount = getCartItemsCount();

  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center h-16">
        <h1 className="text-2xl font-bold text-blue-600">ShopCart</h1>

        <div className="flex items-center gap-6">
          <button
            onClick={() => setCurrentPage("products")}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              currentPage === "products"
                ? "bg-blue-600 text-white shadow"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            Products
          </button>

          <button
            onClick={() => setCurrentPage("cart")}
            className="relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
          >
            <ShoppingCart size={20} />
            Cart
            {getCartItemsCount() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {getCartItemsCount()}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
