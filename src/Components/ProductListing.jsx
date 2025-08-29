// ProductListing.js
import React from "react";
import ProductCard from "../Components/ProductCard";
import { useCart } from "../Context/CartContext";

const ProductListing = ({ searchTerm }) => {
  // Get products from context
  const { products } = useCart();

  // Filter products based on search term
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* Products Count */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Our Products</h2>
        <p className="text-gray-600">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
          {searchTerm && ` found for "${searchTerm}"`}
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* No Products Found Message */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            No products found
          </h3>
          <p className="text-gray-600">Try searching with different keywords</p>
        </div>
      )}
    </div>
  );
};

export default ProductListing;
