import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchStatus,
  addStatus,
  updateStatus,
  deleteStatus,
} from "../../features/status/statusSlice";
import { FaSpinner, FaEdit, FaTrash } from "react-icons/fa";

export default function StatusPage() {
  const dispatch = useDispatch();
  const { items, loading, error, meta } = useSelector((state) => state.status);

  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    dispatch(fetchStatus({ page }));
  }, [dispatch, page]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      dispatch(updateStatus({ id: editId, name }));
    } else {
      dispatch(addStatus({ name }));
    }
    setName("");
    setEditId(null);
  };

  const handleEdit = (status) => {
    setName(status.name);
    setEditId(status.id);
  };

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= meta.last_page) {
      setPage(newPage);
    }
  };

  const statusList = Array.isArray(items) ? items : items?.data || [];

  return (
    <div className="px-2 min-h-screen bg-gray-50">
      <div className="mx-auto bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
          ⚙️ Status Management
        </h2>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 mb-6"
        >
          <input
            type="text"
            placeholder="Enter status name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
            required
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition"
          >
            {editId ? "Update" : "Add"}
          </button>
        </form>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center items-center py-10">
            <FaSpinner className="animate-spin text-blue-600 text-4xl" />
            <span className="ml-3 text-blue-600 font-semibold text-lg">
              Loading statuses...
            </span>
          </div>
        )}

        {/* Error */}
        {error && (
          <p className="text-red-500 text-center font-medium">{error}</p>
        )}

        {/* Empty State */}
        {!loading && statusList.length === 0 && (
          <div className="text-center text-gray-500 py-6">
            No statuses found.
          </div>
        )}

        {/* Table */}
        {!loading && statusList.length > 0 && (
          <div className="overflow-x-auto border border-gray-200 rounded-xl">
            <table className="w-full border-collapse text-left">
              <thead className="bg-gray-100">
                <tr>
                  <th className="p-3 border-b font-semibold text-gray-700">ID</th>
                  <th className="p-3 border-b font-semibold text-gray-700">Name</th>
                  <th className="p-3 border-b font-semibold text-gray-700 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {statusList.map((status, index) => (
                  <tr
                    key={status.id}
                    className={`${index % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100 transition`}
                  >
                    <td className="p-3 border-b text-gray-700">{status.id}</td>
                    <td className="p-3 border-b text-gray-800">{status.name}</td>
                    <td className="p-3 border-b text-center">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => handleEdit(status)}
                          className="flex items-center gap-2 px-3 py-1.5 bg-yellow-500 hover:bg-yellow-600 text-white rounded-full transition"
                        >
                          <FaEdit /> Edit
                        </button>
                        <button
                          onClick={() => dispatch(deleteStatus(status.id))}
                          className="flex items-center gap-2 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-full transition"
                        >
                          <FaTrash /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination */}
        {meta && meta.last_page > 1 && (
          <div className="flex justify-center items-center gap-2 mt-4">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            >
              Prev
            </button>

            {Array.from({ length: meta.last_page }, (_, i) => i + 1).map((pNum) => (
              <button
                key={pNum}
                onClick={() => handlePageChange(pNum)}
                className={`px-3 py-1 rounded ${
                  page === pNum
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {pNum}
              </button>
            ))}

            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === meta.last_page}
              className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
