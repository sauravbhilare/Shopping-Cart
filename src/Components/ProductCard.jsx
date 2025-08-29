// ProductCard.js
import React from "react";
import { Plus } from "lucide-react";
import { useCart } from "../Context/CartContext";

const ProductCard = ({ product }) => {
  // Get cart functions from context
  const { addToCart, isInCart, getCartItem } = useCart();

  // Check if this product is already in cart
  const inCart = isInCart(product.id);
  const cartItem = getCartItem(product.id);

  const handleAddToCart = () => {
    addToCart(product);
  };

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-xl transition overflow-hidden group">
      <img
        src={product.image}
        alt={product.name}
        className="h-40 w-full object-cover group-hover:scale-105 transition-transform duration-300"
      />
      <div className="p-5">
        <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500">{product.category}</p>

        <div className="mt-4 flex justify-between items-center">
          <span className="text-xl font-bold text-green-600">
            ₹{product.price.toLocaleString()}
          </span>
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition"
          >
            <Plus size={16} className="inline mr-1" />
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
