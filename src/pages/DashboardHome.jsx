import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchDashboard } from "../features/dashboard/dashboardSlice";
import {
  FaBoxOpen,
  FaTags,
} from "react-icons/fa";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LabelList,
  ResponsiveContainer,
} from "recharts";

export default function DashboardHome() {
  const dispatch = useDispatch();
  const { totalProducts, statusCounts, totalCategories, productsByCategory, loading, error } =
    useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboard());
  }, [dispatch]);

  // Prepare status data dynamically
  const statusData = Object.keys(statusCounts).map((key) => ({
    name: key,
    value: statusCounts[key],
  }));

  const statusColors = ["#22c55e", "#ef4444", "#facc15", "#3b82f6", "#8b5cf6", "#f97316"];

  const cardStyle =
    "flex items-center gap-3 bg-white shadow-lg rounded-xl p-5 flex-1 hover:shadow-2xl transition";

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className={cardStyle}>
          <FaBoxOpen className="text-blue-600 text-4xl" />
          <div>
            <p className="text-gray-500 text-sm">Total Products</p>
            <p className="text-2xl font-bold">{totalProducts}</p>
          </div>
        </div>

        {statusData.map((status, index) => (
          <div key={status.name} className={cardStyle}>
            <div
              className={`text-4xl ${
                index % 2 === 0 ? "text-green-500" : index % 3 === 0 ? "text-red-500" : "text-yellow-500"
              }`}
            >
              {/* Placeholder icon, can map icons dynamically */}
              <FaBoxOpen />
            </div>
            <div>
              <p className="text-gray-500 text-sm">{status.name}</p>
              <p className="text-2xl font-bold">{status.value}</p>
            </div>
          </div>
        ))}

        <div className={cardStyle}>
          <FaTags className="text-purple-500 text-4xl" />
          <div>
            <p className="text-gray-500 text-sm">Total Categories</p>
            <p className="text-2xl font-bold">{totalCategories}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Status Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="font-semibold mb-4 text-gray-700 text-lg">Product Status Distribution</h3>
          {loading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : error ? (
            <p className="text-red-500 text-center">{error}</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={statusColors[index % statusColors.length]} />
                  ))}
                </Pie>
                <Legend verticalAlign="bottom" />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Products by Category Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h3 className="font-semibold mb-4 text-gray-700 text-lg">Products by Category</h3>
          {loading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : error ? (
            <p className="text-red-500 text-center">{error}</p>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={productsByCategory}
                margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
              >
                <XAxis dataKey="name" tick={{ fill: "#4b5563", fontSize: 14 }} />
                <YAxis allowDecimals={false} tick={{ fill: "#4b5563", fontSize: 14 }} />
                <Tooltip />
                <Bar dataKey="count" radius={[10, 10, 0, 0]}>
                  {productsByCategory.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={statusColors[index % statusColors.length]}
                    />
                  ))}
                  <LabelList
                    dataKey="count"
                    position="top"
                    fill="#111827"
                    fontSize={14}
                    fontWeight="bold"
                  />
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
