import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FiShoppingCart, FiUser, FiLogOut, FiMonitor } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <nav className="navbar glass">
      <div className="container navbar-container">
        <Link to="/" className="navbar-brand heading-gradient">
          <FiMonitor className="brand-icon" />
          <span>TechLaptop</span>
        </Link>
        
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          {user?.role === 'ADMIN' && (
            <Link to="/admin" className="nav-link admin-link">Admin Dashboard</Link>
          )}
        </div>

        <div className="navbar-actions">
          {user ? (
            <>
              <span className="user-greeting">Hi, {user.username}</span>
              <Link to="/cart" className="action-btn">
                <FiShoppingCart size={20} />
              </Link>
              <Link to="/orders" className="action-btn">
                <FiUser size={20} />
              </Link>
              <button onClick={handleLogout} className="action-btn logout-btn">
                <FiLogOut size={20} />
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">Login</Link>
              <Link to="/register" className="btn btn-primary">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
