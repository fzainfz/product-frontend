import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import jwt_decode from "jwt-decode";

import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import HomePage from "./pages/HomePage"; // Public home page with products
import { setAuth, autoLogout } from "./features/auth/authSlice";

function App() {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  // Persist Redux state from localStorage on page load
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    const storedToken = localStorage.getItem("token");

    if (storedUser && storedToken) {
      try {
        const decoded = jwt_decode(storedToken);
        const currentTime = Date.now() / 1000;

        if (decoded.exp < currentTime) {
          dispatch(autoLogout());
        } else {
          dispatch(setAuth({ user: storedUser, token: storedToken }));
        }
      } catch (err) {
        dispatch(autoLogout());
      }
    }
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        {/* Public HomePage */}
        <Route
          path="/"
          element={!user ? <HomePage /> : <Navigate to="/admin" />}
        />

        {/* Login */}
        <Route
          path="/login"
          element={!user ? <Login /> : <Navigate to="/admin" />}
        />

        {/* Admin dashboard */}
        <Route
          path="/admin/*"
          element={user ? <AdminDashboard user={user} /> : <Navigate to="/login" />}
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
