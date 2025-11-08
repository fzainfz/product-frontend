import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

// Fetch all products with optional filters
export const fetchProducts = createAsyncThunk(
  "products/fetchAll",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams();

      if (filters.search) query.append("search", filters.search);
      if (filters.product_category_id) query.append("product_category_id", filters.product_category_id);
      if (filters.product_status_id) query.append("product_status_id", filters.product_status_id);
      if (filters.page) query.append("page", filters.page);

      const res = await api.get(`/get-products?${query.toString()}`);
      // Return both data and meta info for pagination
      return {
        items: res.data.data || [],
        meta: res.data.meta || { current_page: 1, last_page: 1, per_page: 10, total: 0 }
      };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch products");
    }
  }
);

// Add product
export const addProduct = createAsyncThunk(
  "products/add",
  async ({ name, price, product_category_id, product_status_id, images }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("product_category_id", product_category_id);
      formData.append("product_status_id", product_status_id);

      if (images && images.length > 0) {
        images.forEach(img => formData.append("images[]", img));
      }

      const res = await api.post("/store-product", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to add product");
    }
  }
);

// Update product
export const updateProduct = createAsyncThunk(
  "products/update",
  async ({ id, name, price, product_category_id, product_status_id, images }, { rejectWithValue }) => {
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("price", price);
      formData.append("product_category_id", product_category_id);
      formData.append("product_status_id", product_status_id);

      if (images && images.length > 0) {
        images.forEach(img => formData.append("images[]", img));
      }

      const res = await api.post(`/update-product/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to update product");
    }
  }
);

// Delete product
export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/delete-product/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to delete product");
    }
  }
);

const productSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    meta: { current_page: 1, last_page: 1, per_page: 10, total: 0 },
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.meta = action.payload.meta;
        state.loading = false;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      // Add
      .addCase(addProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.items.push(action.payload);
        state.loading = false;
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      // Update
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.items = state.items.map(p => p.id === action.payload.id ? action.payload : p);
        state.loading = false;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      // Delete
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(p => p.id !== action.payload);
      });
  },
});

export default productSlice.reducer;
