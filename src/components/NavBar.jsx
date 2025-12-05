import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/NavBar.css";

const NavBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => (isActive ? "active-link" : "")}>Home</NavLink>
      <NavLink to="/about" className={({ isActive }) => (isActive ? "active-link" : "")}>About</NavLink>
      <NavLink to="/items" className={({ isActive }) => (isActive ? "active-link" : "")}>Characters</NavLink>

      {!user && (
        <>
          <NavLink to="/login" className={({ isActive }) => (isActive ? "active-link" : "")}>Login</NavLink>
          <NavLink to="/signup" className={({ isActive }) => (isActive ? "active-link" : "")}>Signup</NavLink>
        </>
      )}

      {user && (
        <>
          <NavLink to="/profile" className={({ isActive }) => (isActive ? "active-link" : "")}>Profile</NavLink>
          <button onClick={handleLogout} className="logout-btn">Logout</button>
        </>
      )}
    </nav>
  );
};

export default NavBar;
