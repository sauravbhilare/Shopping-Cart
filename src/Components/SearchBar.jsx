// SearchBar.js
import React from "react";
import { Search, X } from "lucide-react";

const SearchBar = ({ searchTerm, setSearchTerm }) => {
  const handleClearSearch = () => {
    setSearchTerm("");
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Find Your Products
      </h2>

      <div className="relative max-w-md">
        {/* Search Icon */}
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={20}
        />

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search by product name or category..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />

        {/* Clear Search Button */}
        {searchTerm && (
          <button
            onClick={handleClearSearch}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        )}
      </div>

      {/* Search Results Info */}
      {searchTerm && (
        <p className="mt-2 text-sm text-gray-600">
          Searching for: "<span className="font-medium">{searchTerm}</span>"
        </p>
      )}
    </div>
  );
};

export default SearchBar;
