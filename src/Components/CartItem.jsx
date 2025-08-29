// CartItem.js
import React from "react";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useCart } from "../Context/CartContext";

const CartItem = ({ item }) => {
  // Get cart functions from context
  const { increaseQuantity, decreaseQuantity, removeFromCart } = useCart();

  // Handle quantity change functions
  const handleIncrease = () => {
    increaseQuantity(item.id);
  };

  const handleDecrease = () => {
    decreaseQuantity(item.id);
  };

  const handleRemove = () => {
    removeFromCart(item.id);
  };

  // Calculate total price for this item
  const itemTotal = item.price * item.quantity;

  return (
    <div className="bg-white rounded-lg shadow-sm p-4 flex items-center gap-4 border border-gray-100 hover:shadow-md transition">
      <img
        src={item.image}
        alt={item.name}
        className="w-16 h-16 rounded-lg object-cover"
      />

      <div className="flex-1">
        <h3 className="font-semibold text-gray-800">{item.name}</h3>
        <p className="text-sm text-gray-500">₹{item.price.toLocaleString()}</p>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => decreaseQuantity(item.id)}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 transition"
        >
          <Minus size={14} />
        </button>
        <span className="w-6 text-center">{item.quantity}</span>
        <button
          onClick={() => increaseQuantity(item.id)}
          className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          <Plus size={14} />
        </button>
      </div>

      <div className="text-right">
        <p className="font-bold text-gray-800">
          ₹{(item.price * item.quantity).toLocaleString()}
        </p>
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-500 hover:text-red-700 text-sm mt-1"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
