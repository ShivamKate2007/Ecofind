import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext'; // Import useAuth
import './ProductDetailPage.css';

function ProductDetailPage() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState(''); // For success/error messages
  const { id } = useParams();
  const { token, isLoggedIn } = useAuth(); // Get token and login status

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError('Failed to load product details.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProductDetails();
  }, [id]);

  const handleAddToCart = async () => {
    if (!isLoggedIn) {
      alert('Please log in to add items to your cart.');
      return;
    }
    setMessage('');
    try {
      await axios.post('http://localhost:3000/api/cart', 
        { productId: product.id }, // Request body
        { headers: { Authorization: `Bearer ${token}` } } // Headers
      );
      setMessage('Item added to cart successfully!');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to add item to cart.');
    }
  };

  const handleImageError = (e) => {
    e.target.src = 'https://placehold.co/800x400/EEE/31343C?text=No+Image';
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="error-message">{error}</div>;
  if (!product) return <div>Product not found.</div>;

  return (
    <div className="product-detail-container">
      <img
        src={product.image_url || 'https://placehold.co/800x400/EEE/31343C?text=No+Image'}
        alt={product.title}
        className="product-detail-image"
        onError={handleImageError}
      />
      <h1 className="product-detail-title">{product.title}</h1>
      <p className="product-detail-price">${parseFloat(product.price).toFixed(2)}</p>
      
      {/* Add to Cart Button and Message */}
      {isLoggedIn && (
        <div className="add-to-cart-section">
          <button onClick={handleAddToCart} className="add-to-cart-button">Add to Cart</button>
          {message && <p className="cart-message">{message}</p>}
        </div>
      )}

      <p className="product-detail-category">
        <span>Category:</span> {product.category}
      </p>
      <p className="product-detail-seller">
        <span>Sold by:</span> {product.sellerName}
      </p>
      <div className="product-detail-description">
        <h2>Description</h2>
        <p>{product.description}</p>
      </div>
    </div>
  );
}

export default ProductDetailPage;

