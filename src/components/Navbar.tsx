import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Bus, LogOut, Menu, X, Clock } from 'lucide-react';
import './Navbar.css';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  // Simulating auth state
  const isAuthenticated = true;
  const isAdmin = true;
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    // mock logout
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo">
          <Bus className="logo-icon" size={28} />
          <span>Speed Bus</span>
        </Link>
        
        <div className="desktop-menu">
          <Link to="/search" className={`nav-link ${location.pathname === '/search' ? 'active' : ''}`}>Search Buses</Link>
          {isAuthenticated ? (
            <>
              <Link to="/bookings" className={`nav-link ${location.pathname === '/bookings' ? 'active' : ''}`}>
                <Clock size={18} style={{marginRight: '6px'}}/>
                My Bookings
              </Link>
              {isAdmin && (
                <Link to="/admin" className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}>Admin Dashboard</Link>
              )}
              <button onClick={handleLogout} className="btn-logout">
                <LogOut size={18} />
                Logout
              </button>
            </>
          ) : (
            <button className="btn-primary" onClick={() => alert('Login Modal')}>Login / Register</button>
          )}
        </div>

        <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu">
          <Link to="/search" className="nav-link" onClick={() => setIsOpen(false)}>Search Buses</Link>
          {isAuthenticated ? (
            <>
              <Link to="/bookings" className="nav-link" onClick={() => setIsOpen(false)}>My Bookings</Link>
              {isAdmin && (
                <Link to="/admin" className="nav-link" onClick={() => setIsOpen(false)}>Admin Dashboard</Link>
              )}
              <button onClick={() => { handleLogout(); setIsOpen(false); }} className="btn-logout">Logout</button>
            </>
          ) : (
            <button className="btn-primary" onClick={() => { alert('Login Modal'); setIsOpen(false); }}>Login / Register</button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
