import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AddProductPage from './pages/AddProductPage';
import MyListingsPage from './pages/MyListingsPage';
import EditProductPage from './pages/EditProductPage';
import DashboardPage from './pages/DashboardPage';
import CartPage from './pages/CartPage';
import { useAuth } from './context/AuthContext';
import './App.css';

function App() {
  const { isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-container">
      {/* REPAIR: The mobile menu has been moved inside the navbar */}
      <nav className="navbar">
        <Link to="/" className="nav-logo">EcoFinds</Link>
        
        <div className="nav-links desktop">
          <Link to="/">Home</Link>
          {isLoggedIn ? (
            <>
              <Link to="/dashboard">Dashboard</Link>
              <Link to="/my-listings">My Listings</Link>
              <Link to="/add-product">Add Product</Link>
              <Link to="/cart" className="nav-cart-link">Cart</Link>
              <button onClick={handleLogout} className="nav-button">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>

        <div className="hamburger-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <div></div>
          <div></div>
          <div></div>
        </div>
        
        {/* The mobile menu is now a child of the relatively positioned navbar */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
            <Link to="/">Home</Link>
            {isLoggedIn ? (
              <>
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/my-listings">My Listings</Link>
                <Link to="/add-product">Add Product</Link>
                <Link to="/cart">Cart</Link>
                <button onClick={handleLogout} className="nav-button">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
              </>
            )}
        </div>
      </nav>

      {/* Conditionally apply the 'blurred' class for the blur effect */}
      <main className={`page-content ${isMenuOpen ? 'blurred' : ''}`}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/products/:id" element={<ProductDetailPage />} />
          <Route path="/add-product" element={<AddProductPage />} />
          <Route path="/my-listings" element={<MyListingsPage />} />
          <Route path="/edit-product/:id" element={<EditProductPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

