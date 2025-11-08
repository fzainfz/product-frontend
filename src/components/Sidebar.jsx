import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Hamburger */}
      <div className="sm:hidden flex items-center bg-gray-800 text-white p-4">
        <button onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
        <h1 className="ml-4 text-xl font-bold">Admin</h1>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen w-64 bg-gray-800 text-white flex flex-col z-50 transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"} sm:translate-x-0`}
      >
      
        <NavLink
            to="/"
            className={({ isActive }) =>
              `p-4 hover:bg-gray-700 ${isActive ? "bg-gray-700" : ""}`
            }
            onClick={() => setIsOpen(false)} // close sidebar on mobile click
          >
            Admin
          </NavLink>
        <nav className="flex-1 flex flex-col mt-4">
          <NavLink
            to="/admin/products"
            className={({ isActive }) =>
              `p-4 hover:bg-gray-700 ${isActive ? "bg-gray-700" : ""}`
            }
            onClick={() => setIsOpen(false)} // close sidebar on mobile click
          >
            Products
          </NavLink>
          <NavLink
            to="/admin/categories"
            className={({ isActive }) =>
              `p-4 hover:bg-gray-700 ${isActive ? "bg-gray-700" : ""}`
            }
            onClick={() => setIsOpen(false)}
          >
            Categories
          </NavLink>
          <NavLink
            to="/admin/status"
            className={({ isActive }) =>
              `p-4 hover:bg-gray-700 ${isActive ? "bg-gray-700" : ""}`
            }
            onClick={() => setIsOpen(false)}
          >
            Status
          </NavLink>
        </nav>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-40 sm:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}
