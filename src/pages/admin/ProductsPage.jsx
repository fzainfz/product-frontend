import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../../features/products/productSlice";
import { fetchCategories } from "../../features/categories/categorySlice";
import { fetchStatus } from "../../features/status/statusSlice";
import { FaSpinner } from "react-icons/fa";

export default function ProductsPage() {
  const dispatch = useDispatch();
  const { items, loading, error, meta } = useSelector((state) => state.products);
  const categories = useSelector((state) => state.categories.items);
  const statuses = useSelector((state) => state.status.items);

  // Form states
  const [form, setForm] = useState({
    name: "",
    price: "",
    product_category_id: "",
    product_status_id: "",
    images: [],
  });
  const [editId, setEditId] = useState(null);

  // Filter states
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [statusId, setStatusId] = useState("");
  const [page, setPage] = useState(1);

  // Load categories & statuses
  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchStatus());
  }, [dispatch]);

  // Load products when filters or page changes
  useEffect(() => {
    const params = {
      search,
      product_category_id: categoryId,
      product_status_id: statusId,
      page,
    };
    dispatch(fetchProducts(params));
  }, [search, categoryId, statusId, page, dispatch]);

  // Form handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setForm((prev) => ({ ...prev, images: [...e.target.files] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      dispatch(updateProduct({ id: editId, ...form }));
    } else {
      dispatch(addProduct(form));
    }
    setForm({
      name: "",
      price: "",
      product_category_id: "",
      product_status_id: "",
      images: [],
    });
    setEditId(null);
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setForm({
      name: product.name,
      price: product.price,
      product_category_id: product.product_category_id,
      product_status_id: product.product_status_id,
      images: [],
    });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      dispatch(deleteProduct(id));
    }
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= meta.last_page) setPage(newPage);
  };

  return (
    <div className="px-2 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        🛍️ Product Management
      </h2>

      {/* Grid layout: 75% form, 25% filters */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        {/* Add/Edit Form */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
          <h3 className="text-xl font-semibold mb-4 text-gray-700">
            {editId ? "✏️ Edit Product" : "➕ Add New Product"}
          </h3>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Product Name"
              className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
            />
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="Price"
              className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
            />

            <select
              name="product_category_id"
              value={form.product_category_id}
              onChange={handleChange}
              className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>

            <select
              name="product_status_id"
              value={form.product_status_id}
              onChange={handleChange}
              className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-400 outline-none"
              required
            >
              <option value="">Select Status</option>
              {statuses.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            <div className="col-span-2">
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                className="border rounded-lg p-2 w-full cursor-pointer"
              />
            </div>

            <div className="col-span-2 text-right">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-semibold transition"
              >
                {editId ? "Update Product" : "Add Product"}
              </button>
            </div>
          </form>
        </div>

        {/* Filters */}
        <div className="lg:col-span-1 bg-white rounded-xl shadow p-6 sticky top-28">
          <h3 className="text-lg font-semibold mb-4 text-gray-700">Filters</h3>

          <div className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border p-2 rounded shadow-sm focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="border p-2 rounded shadow-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <select
              value={statusId}
              onChange={(e) => setStatusId(e.target.value)}
              className="border p-2 rounded shadow-sm focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Statuses</option>
              {statuses.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Product List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center h-64 space-y-4">
          <FaSpinner className="animate-spin text-blue-600 text-5xl" />
          <p className="text-gray-600 text-lg font-medium">Loading Products...</p>
        </div>
      ) : items.length === 0 ? (
        <p className="text-center text-gray-500">No products found</p>
      ) : (
        <>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.map((prod) => {
              const image =
                prod.image_urls && prod.image_urls.length > 0
                  ? prod.image_urls[0]
                  : "https://via.placeholder.com/300x200?text=No+Image";

              // Status color
              let statusColor = "bg-gray-300 text-gray-800";
              if (prod.status?.name === "Available") statusColor = "bg-green-100 text-green-800";
              else if (prod.status?.name === "Unavailable") statusColor = "bg-red-100 text-red-800";
              else if (prod.status?.name === "Pending") statusColor = "bg-yellow-100 text-yellow-800";

              return (
                <div
                  key={prod.id}
                  className="bg-white rounded-2xl shadow-md hover:shadow-xl transition border border-gray-100 overflow-hidden relative"
                >
                  {/* Status badge */}
                  <span
                    className={`absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-semibold ${statusColor}`}
                  >
                    {prod.status?.name || "N/A"}
                  </span>

                  {/* Product image */}
                  <img
                    src={image}
                    alt={prod.name}
                    className="h-48 w-full object-cover"
                  />

                  {/* Name and Price */}
                  <div className="p-4 flex justify-between items-center">
                    <h3 className="font-semibold text-lg text-gray-800">{prod.name}</h3>
                    <p className="text-gray-700 font-semibold">💲{prod.price}</p>
                  </div>

                  {/* Category */}
                  <p className="px-4 pb-4 text-sm text-gray-600">
                    Category: {prod.category?.name || "N/A"}
                  </p>

                  {/* Actions */}
                  <div className="px-4 pb-4 flex justify-between">
                    <button
                      onClick={() => handleEdit(prod)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white px-3 py-1 rounded-full text-sm"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(prod.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-full text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          {meta && meta.last_page > 1 && (
            <div className="flex justify-center items-center mt-6 space-x-2">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="px-3 py-1 bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-50"
              >
                Prev
              </button>
              {[...Array(meta.last_page)].map((_, index) => {
                const pageNum = index + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`px-3 py-1 rounded-full ${
                      page === pageNum
                        ? "bg-blue-600 text-white"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === meta.last_page}
                className="px-3 py-1 bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}

      {error && <p className="text-red-500 mt-4 text-center">{error}</p>}
    </div>
  );
}
