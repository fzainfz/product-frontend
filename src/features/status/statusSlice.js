import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/api";

// Fetch all statuses with optional pagination
export const fetchStatus = createAsyncThunk(
  "status/fetchAll",
  async (filters = {}, { rejectWithValue }) => {
    try {
      const query = new URLSearchParams();
      if (filters.page) query.append("page", filters.page);
      const res = await api.get(`/get-statuses?${query.toString()}`);
      return {
        items: res.data.data || [],
        meta: res.data.meta || { current_page: 1, last_page: 1, per_page: 10, total: 0 }
      };
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch statuses");
    }
  }
);

// Add status
export const addStatus = createAsyncThunk(
  "status/add",
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post("/store-status", data);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to add status");
    }
  }
);

// Update status
export const updateStatus = createAsyncThunk(
  "status/update",
  async ({ id, name }, { rejectWithValue }) => {
    try {
      const res = await api.put(`/update-status/${id}`, { name });
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to update status");
    }
  }
);

// Delete status
export const deleteStatus = createAsyncThunk(
  "status/delete",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/delete-status/${id}`);
      return id;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to delete status");
    }
  }
);

const statusSlice = createSlice({
  name: "status",
  initialState: {
    items: [],
    meta: { current_page: 1, last_page: 1, per_page: 10, total: 0 },
    loading: false,
    error: null,
    page: 1 // track current page
  },
  reducers: {
    setPage: (state, action) => {
      state.page = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchStatus.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStatus.fulfilled, (state, action) => {
        state.items = action.payload.items;
        state.meta = action.payload.meta;
        state.loading = false;
      })
      .addCase(fetchStatus.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      })

      // Add
      .addCase(addStatus.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
        state.meta.total += 1;
      })

      // Update
      .addCase(updateStatus.fulfilled, (state, action) => {
        const index = state.items.findIndex((s) => s.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })

      // Delete
      .addCase(deleteStatus.fulfilled, (state, action) => {
        state.items = state.items.filter((s) => s.id !== action.payload);
        state.meta.total -= 1;
      });
  },
});

export const { setPage } = statusSlice.actions;
export default statusSlice.reducer;
