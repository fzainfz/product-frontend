import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { logoutUser } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { FaUserCircle, FaChevronDown, FaBars } from "react-icons/fa";

export default function Header({ user, toggleSidebar }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser());
    } catch (err) {
      console.error("Logout failed", err);
    }
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/"); // Redirect to public home page
  };

  return (
    <div className="py-4 h-16 bg-white-100 flex justify-between items-center px-4 sm:px-6 shadow sticky top-0 z-30">
      {/* Hamburger for mobile */}
      {toggleSidebar && (
        <button
          className="sm:hidden text-gray-700 mr-2"
          onClick={toggleSidebar}
        >
          <FaBars size={24} />
        </button>
      )}

      <div className="text-lg font-semibold text-gray-800">
        Welcome, {user?.name || "Guest"}
      </div>

      {/* User Dropdown */}
      {user ? (
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 bg-white px-3 py-1 rounded shadow hover:bg-gray-100"
          >
            <FaUserCircle size={24} />
            <span className="hidden sm:inline">{user.name}</span>
            <FaChevronDown size={14} />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg overflow-hidden z-50">
              <div className="px-4 py-2 border-b text-gray-700">
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 hover:bg-red-500 hover:text-white text-red-600"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      ) : (
        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 text-white px-4 py-1 rounded-full hover:bg-blue-700 shadow-lg"
        >
          Login
        </button>
      )}
    </div>
  );
}
