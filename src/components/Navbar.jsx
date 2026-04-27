import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container">
        
        
        <Link className="navbar-brand fw-bold" to="/users">
          User Management
        </Link>

        
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link
                to="/users"
                className={`nav-link ${
                  location.pathname === '/users' ? 'active fw-bold' : ''
                }`}
              >
                Users
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/users/add"
                className={`nav-link ${
                  location.pathname === '/users/add' ? 'active fw-bold' : ''
                }`}
              >
                Add User
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;