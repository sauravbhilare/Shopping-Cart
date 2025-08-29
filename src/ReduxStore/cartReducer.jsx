// cartReducer.js
// Initial state for the shopping cart
export const initialState = {
  products: [
    {
      id: 1,
      name: "Laptop",
      price: 50000,
      category: "Electronics",
      image:
        "https://cdn.mos.cms.futurecdn.net/Gw3Se82bvppoJsHc4rCVsQ-1200-80.jpg.webp",
    },
    {
      id: 2,
      name: "Phone",
      price: 20000,
      category: "Electronics",
      image:
        "https://s3bg.cashify.in/gpro/uploads/2019/07/04134341/apple-iphone-x-front.jpg?w=320",
    },
    {
      id: 3,
      name: "Headphones",
      price: 3000,
      category: "Electronics",
      image:
        "https://www.leafstudios.in/cdn/shop/files/1_a43c5e0b-3a47-497d-acec-b4764259b10e_1024x1024.png?v=1750486829",
    },
    {
      id: 4,
      name: "Keyboard",
      price: 2000,
      category: "Electronics",
      image:
        "https://ctl.net/cdn/shop/products/ctl-ctl-wireless-keyboard-for-chrome-os-works-with-chromebook-29142051258456.jpg?v=1647376204",
    },
    {
      id: 5,
      name: "Mouse",
      price: 1000,
      category: "Electronics",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx3qARXQdkyZYhkR35oeGLmLoIWjODSqbNbA&s",
    },
    {
      id: 6,
      name: "Monitor",
      price: 15000,
      category: "Electronics",
      image:
        "https://www.lg.com/content/dam/channel/wcms/in/images/monitors/27gs60f-b_atr_eail_in_c/gallery/27GS60F-B-DZ-1.jpg/jcr:content/renditions/thum-1600x1062.jpeg",
    },
    {
      id: 7,
      name: "Tablet",
      price: 25000,
      category: "Electronics",
      image:
        "https://media.wired.com/photos/682cf7f8b7951ee9a5122b7f/4:3/w_960,c_limit/Surface-Pro_1.png",
    },
    {
      id: 8,
      name: "Speaker",
      price: 4000,
      category: "Electronics",
      image:
        "https://images.philips.com/is/image/philipsconsumer/53f913edc2674885ae71b0c400e6ec9e?wid=700&hei=700&$pnglarge$",
    },
  ],
  cart: [],
};

// Action types constants
export const actionTypes = {
  ADD_TO_CART: "ADD_TO_CART",
  REMOVE_FROM_CART: "REMOVE_FROM_CART",
  INCREASE_QUANTITY: "INCREASE_QUANTITY",
  DECREASE_QUANTITY: "DECREASE_QUANTITY",
  CLEAR_CART: "CLEAR_CART",
};

// Action creators
export const addToCart = (product) => ({
  type: actionTypes.ADD_TO_CART,
  payload: product,
});

export const removeFromCart = (productId) => ({
  type: actionTypes.REMOVE_FROM_CART,
  payload: productId,
});

export const increaseQuantity = (productId) => ({
  type: actionTypes.INCREASE_QUANTITY,
  payload: productId,
});

export const decreaseQuantity = (productId) => ({
  type: actionTypes.DECREASE_QUANTITY,
  payload: productId,
});

export const clearCart = () => ({
  type: actionTypes.CLEAR_CART,
});

// Main reducer function
export const cartReducer = (state, action) => {
  switch (action.type) {
    case actionTypes.ADD_TO_CART:
      // Check if item already exists in cart
      const existingItem = state.cart.find(
        (item) => item.id === action.payload.id
      );

      if (existingItem) {
        // If item exists, increase quantity
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      } else {
        // If new item, add to cart with quantity 1
        return {
          ...state,
          cart: [...state.cart, { ...action.payload, quantity: 1 }],
        };
      }

    case actionTypes.REMOVE_FROM_CART:
      // Remove item completely from cart
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.payload),
      };

    case actionTypes.INCREASE_QUANTITY:
      // Increase quantity of specific item
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      };

    case actionTypes.DECREASE_QUANTITY:
      // Decrease quantity (minimum 1)
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: Math.max(1, item.quantity - 1) }
            : item
        ),
      };

    case actionTypes.CLEAR_CART:
      // Empty the entire cart
      return {
        ...state,
        cart: [],
      };

    default:
      return state;
  }
};
