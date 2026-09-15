import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  screenProducts: [],
  cartProducts: {},
};

export const ProductSlice = createSlice({
  name: "Product",
  initialState,
  reducers: {
    setScreenProducts: (state, action) => {
      state.screenProducts = action.payload;
    },
    setCartProducts: (state, action) => {
      if (state.cartProducts[action.payload]) {
        state.cartProducts = {
          ...state.cartProducts,
          [action.payload]: {
            quantity: state.cartProducts[action.payload].quantity + 1,
          },
        };
      } else {
        state.cartProducts = {
          ...state.cartProducts,
          [action.payload]: {
            quantity: 1,
          },
        };
      }
    },
    decreaseCartProduct: (state, action) => {
      const product = state.cartProducts[action.payload];

      if (!product) return;

      if (product.quantity === 1) {
        delete state.cartProducts[action.payload];
        return;
      }

      product.quantity -= 1;
    },
    removeCartProduct: (state, action) => {
      delete state.cartProducts[action.payload];
    },
  },
});

export const {
  setScreenProducts,
  setCartProducts,
  decreaseCartProduct,
  removeCartProduct,
} = ProductSlice.actions;

export default ProductSlice.reducer;