import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { availableCategories } from '../utils/categories'; // Import categories
import './Form.css';

function AddProductPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: availableCategories[0], // Default to the first category
    price: '',
    imageUrl: '',
  });

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const { token } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);

    try {
      await axios.post('http://localhost:3000/api/products', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMessage('Product listed successfully! Redirecting...');
      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (error) {
      setIsError(true);
      if (error.response && error.response.data) {
        setMessage(error.response.data.message);
      } else {
        setMessage('Failed to list product. Please try again.');
      }
    }
  };

  return (
    <div className="form-container">
      <h1>Add New Product</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Product Title</label>
          <input type="text" id="title" name="title" value={formData.title} onChange={handleInputChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleInputChange}></textarea>
        </div>
        {/* Changed from text input to a dropdown select */}
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select id="category" name="category" value={formData.category} onChange={handleInputChange} required>
            {availableCategories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="price">Price</label>
          <input type="number" id="price" name="price" value={formData.price} onChange={handleInputChange} required step="0.01" />
        </div>
        <div className="form-group">
          <label htmlFor="imageUrl">Image URL (Placeholder)</label>
          <input type="text" id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} />
        </div>
        <button type="submit" className="form-button">List Product</button>
      </form>
      {message && (
        <div className={`form-message ${isError ? 'error' : 'success'}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default AddProductPage;

