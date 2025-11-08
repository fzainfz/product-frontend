import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../features/products/productSlice";
import { fetchCategories } from "../features/categories/categorySlice";
import { fetchStatus } from "../features/status/statusSlice";
import { FaSpinner } from "react-icons/fa";
import Header from "../components/Header";

export default function HomePage() {
  const dispatch = useDispatch();
  const { items: products, loading, meta } = useSelector((state) => state.products);
  const categories = useSelector((state) => state.categories.items);
  const statuses = useSelector((state) => state.status.items);

  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [statusId, setStatusId] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchStatus());
  }, [dispatch]);

  useEffect(() => {
    const params = { search, product_category_id: categoryId, product_status_id: statusId, page };
    dispatch(fetchProducts(params));
  }, [search, categoryId, statusId, page, dispatch]);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= meta.last_page) setPage(newPage);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />

      <div className="flex flex-col lg:flex-row flex-1 p-4 gap-4">
        {/* Filters */}
        <div className="lg:w-1/4 bg-white p-4 rounded-xl shadow sticky top-20 h-fit">
          <h2 className="text-xl font-bold mb-4">Filters</h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            />
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option value="">All Categories</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <select
              value={statusId}
              onChange={(e) => setStatusId(e.target.value)}
              className="border p-2 rounded focus:ring-2 focus:ring-blue-400 outline-none"
            >
              <option value="">All Statuses</option>
              {statuses.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
            </select>
          </div>
        </div>

        {/* Products */}
        <div className="lg:w-3/4 flex-1">
          {loading ? (
            <div className="flex justify-center items-center h-64 text-blue-600 text-4xl animate-spin">
              <FaSpinner />
            </div>
          ) : products.length === 0 ? (
            <p className="text-gray-500 text-center mt-8">No products found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((p) => (
                <div key={p.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition relative overflow-hidden border border-gray-100">
                  <div className="relative">
                    <img
                      src={p.image_urls?.[0] || "/placeholder.png"}
                      alt={p.name}
                      className="w-full h-48 object-cover"
                    />
                    {/* Status badge */}
                    <span className={`absolute top-2 right-2 px-2 py-1 rounded-full text-white text-xs font-semibold shadow ${
                      p.status?.name === "Available" ? "bg-green-500" :
                      p.status?.name === "Out of Stock" ? "bg-red-500" : "bg-gray-500"
                    }`}>
                      {p.status?.name || "N/A"}
                    </span>
                    {/* Price badge below image */}
                    <span className="absolute bottom-2 left-2 px-2 py-1 rounded-full bg-white text-black font-semibold shadow">
                      💲 {p.price}
                    </span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg mb-1">{p.name}</h3>
                    <p className="text-gray-500 text-sm">Category: {p.category?.name || "N/A"}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {meta?.last_page > 1 && (
            <div className="flex justify-center items-center gap-2 py-6">
              <button
                onClick={() => handlePageChange(page - 1)}
                disabled={page === 1}
                className="px-3 py-1 bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-50"
              >
                Prev
              </button>
              {Array.from({ length: meta.last_page }, (_, i) => i + 1).map((pNum) => (
                <button
                  key={pNum}
                  onClick={() => handlePageChange(pNum)}
                  className={`px-3 py-1 rounded ${
                    pNum === page ? "bg-blue-600 text-white rounded-full" : "bg-gray-200 hover:bg-gray-300 rounded-full"
                  }`}
                >
                  {pNum}
                </button>
              ))}
              <button
                onClick={() => handlePageChange(page + 1)}
                disabled={page === meta.last_page}
                className="px-3 py-1 bg-gray-200 rounded-full hover:bg-gray-300 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
