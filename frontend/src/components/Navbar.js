import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <h2>Ticket Manager</h2>
      {user && (
        <div className="navbar-links">
          <Link to="/tickets">Tickets</Link>
          {user.role === "user" && <Link to="/create-ticket">New Ticket</Link>}
          <span style={{ color: "#aaa", fontSize: "0.85rem" }}>
            {user.name} ({user.role})
          </span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
