// CartContext.js
import React, { createContext, useContext, useReducer } from "react";
import {
  cartReducer,
  initialState,
  actionTypes,
} from "../ReduxStore/cartReducer";

// Create Context
export const CartContext = createContext();

// Custom hook to use cart context
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};

// Provider component that wraps the entire app
export const CartProvider = ({ children }) => {
  // useReducer hook connects our reducer to React
  const [state, dispatch] = useReducer(cartReducer, initialState);

  // Action dispatcher functions
  const addToCart = (product) => {
    dispatch({ type: actionTypes.ADD_TO_CART, payload: product });
  };

  const removeFromCart = (productId) => {
    dispatch({ type: actionTypes.REMOVE_FROM_CART, payload: productId });
  };

  const increaseQuantity = (productId) => {
    dispatch({ type: actionTypes.INCREASE_QUANTITY, payload: productId });
  };

  const decreaseQuantity = (productId) => {
    dispatch({ type: actionTypes.DECREASE_QUANTITY, payload: productId });
  };

  const clearCart = () => {
    dispatch({ type: actionTypes.CLEAR_CART });
  };

  // Helper functions for calculations
  const getCartTotal = () => {
    return state.cart.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  };

  const getCartItemsCount = () => {
    return state.cart.reduce((total, item) => {
      return total + item.quantity;
    }, 0);
  };

  // Find specific item in cart
  const getCartItem = (productId) => {
    return state.cart.find((item) => item.id === productId);
  };

  // Check if product is in cart
  const isInCart = (productId) => {
    return state.cart.some((item) => item.id === productId);
  };

  // Context value that will be provided to all child components
  const value = {
    // State
    products: state.products,
    cart: state.cart,

    // Actions
    addToCart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,

    // Helper functions
    getCartTotal,
    getCartItemsCount,
    getCartItem,
    isInCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
