import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './MyListingsPage.css';

function MyListingsPage() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const { token } = useAuth();

  const fetchMyListings = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/my-products', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setListings(response.data);
    } catch (error) {
      console.error('Failed to fetch listings:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchMyListings();
    }
  }, [token]);

  const handleDelete = async (productId) => {
    // Ask for confirmation before deleting
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await axios.delete(`http://localhost:3000/api/products/${productId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        // Refresh the list after deletion
        fetchMyListings();
      } catch (error) {
        console.error('Failed to delete product:', error);
        alert('Could not delete the product. Please try again.');
      }
    }
  };

  if (loading) return <div>Loading your listings...</div>;

  return (
    <div className="my-listings-container">
      <h1>My Listings</h1>
      {listings.length === 0 ? (
        <p>You haven't listed any products yet.</p>
      ) : (
        <div className="my-listings-grid">
          {listings.map((product) => (
            <div key={product.id} className="listing-item-card">
              <img
                src={product.image_url || 'https://placehold.co/600x400/EEE/31343C?text=No+Image'}
                alt={product.title}
                className="listing-item-image"
              />
              <div className="listing-item-content">
                <h2 className="listing-item-title">{product.title}</h2>
                <p className="listing-item-price">${parseFloat(product.price).toFixed(2)}</p>
              </div>
              <div className="listing-item-actions">
                <Link to={`/edit-product/${product.id}`} className="edit-button" style={{ textDecoration: 'none', textAlign: 'center' }}>Edit</Link>
                <button onClick={() => handleDelete(product.id)} className="delete-button">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyListingsPage;
