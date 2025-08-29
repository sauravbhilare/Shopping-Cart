// CartPage.js
import React from "react";
import { Trash2, ShoppingBag } from "lucide-react";
import CartItem from "../Components/CartItem";
import { useCart } from "../Context/CartContext";

const CartPage = () => {
  // Get cart data and functions from context
  const { cart, getCartTotal, clearCart, getCartItemsCount } = useCart();

  // Handle clear cart with confirmation
  const handleClearCart = () => {
    if (window.confirm("Are you sure you want to clear the cart?")) {
      clearCart();
    }
  };

  // Empty cart state
  if (cart.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          Your cart is empty
        </h2>
        <p className="text-gray-600 mb-6">
          Looks like you haven't added any products to your cart yet.
        </p>
        <div className="inline-flex items-center gap-2 text-blue-600">
          <ShoppingBag size={20} />
          <span>Start shopping to add items!</span>
        </div>
      </div>
    );
  }

  // Cart with items
  return (
    <div className="space-y-6">
      {/* Cart Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Shopping Cart</h2>
          <p className="text-gray-600">
            {getCartItemsCount()} {getCartItemsCount() === 1 ? "item" : "items"}{" "}
            in your cart
          </p>
        </div>

        <button
          onClick={handleClearCart}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center gap-2"
        >
          <Trash2 size={16} />
          Clear Cart
        </button>
      </div>

      {/* Cart Items */}
      <div className="space-y-4">
        {cart.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>

      {/* Cart Summary */}
      <div className="bg-white rounded-lg shadow-md p-6 border-2 border-green-200">
        <div className="space-y-4">
          {/* Order Summary */}
          <div className="border-b pb-4">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Order Summary
            </h3>

            <div className="space-y-2">
              <div className="flex justify-between text-gray-600">
                <span>Items ({getCartItemsCount()}):</span>
                <span>₹{getCartTotal().toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Shipping:</span>
                <span className="text-green-600">Free</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Tax:</span>
                <span>
                  ₹{Math.round(getCartTotal() * 0.18).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Total Amount */}
          <div className="flex justify-between items-center text-xl font-bold">
            <span className="text-gray-800">Total Amount:</span>
            <span className="text-green-600">
              ₹{Math.round(getCartTotal() * 1.18).toLocaleString()}
            </span>
          </div>

          {/* Checkout Button */}
          <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg text-lg font-semibold transition-colors">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
