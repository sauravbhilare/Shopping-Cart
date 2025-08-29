// App.js
import React, { useState } from "react";
import { CartProvider } from "./Context/CartContext";
import Header from "./Components/Header";
import ProductListing from "./Components/ProductListing";
import CartPage from "./Components/CartPage";
import SearchBar from "./Components/SearchBar";

// Main App Component
const ShoppingCartApp = () => {
  // Local state for navigation and search
  const [currentPage, setCurrentPage] = useState("products");
  const [searchTerm, setSearchTerm] = useState("");

  // Clear search when switching to cart page
  const handlePageChange = (page) => {
    setCurrentPage(page);
    if (page === "cart") {
      setSearchTerm("");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header Component */}
      <Header currentPage={currentPage} setCurrentPage={handlePageChange} />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Products Page */}
        {currentPage === "products" && (
          <div>
            {/* Search Bar */}
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

            {/* Product Listing */}
            <ProductListing searchTerm={searchTerm} />
          </div>
        )}

        {/* Cart Page */}
        {currentPage === "cart" && <CartPage />}
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-lg mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-600">
            <p>Built with React + Redux Pattern</p>
            <p className="text-sm mt-1">
              Features: Add to Cart, Remove, Quantity Control, Search, Clear
              Cart
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Root App with Context Provider
export default function App() {
  return (
    <CartProvider>
      <ShoppingCartApp />
    </CartProvider>
  );
}
