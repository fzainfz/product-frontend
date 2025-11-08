import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice.js";
import productReducer from "../features/products/productSlice.js";
import categoryReducer from "../features/categories/categorySlice.js";
import statusReducer from "../features/status/statusSlice.js";
import dashboardReducer from "../features/dashboard/dashboardSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    categories: categoryReducer,
    status: statusReducer,
    dashboard:dashboardReducer
  },
});
