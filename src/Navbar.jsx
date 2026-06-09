// Navbar.jsx
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import { CartContext } from "./CartContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const displayName = user?.displayName || user?.email?.split("@")[0] || "User";

  return (
    <nav className="navbar">
      <div className="logo-section">
        <h2>🍕 Food Corner</h2>
      </div>
      <div className="nav-links">
        <Link to="/">Menu</Link>
        <Link to="/orders">Order History</Link>
        <Link to="/contact">Support</Link>
        <Link to="/cart" className="cart-btn">
          🛒 Cart ({totalItems})
        </Link>
        {user && (
          <>
            <span className="user-name">Welcome, {displayName}</span>
            <button className="logout-btn" onClick={logout}>
              Sign Out
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;