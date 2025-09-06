import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { availableCategories } from '../utils/categories'; // Import categories
import './Form.css';

function EditProductPage() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    price: '',
    imageUrl: '',
  });

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const { token } = useAuth();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    const fetchProductData = async () => {
      try {
        const response = await axios.get(`http://localhost:3000/api/products/${id}`);
        const { title, description, category, price, image_url } = response.data;
        setFormData({ title, description, category, price, imageUrl: image_url || '' });
      } catch (error) {
        console.error('Failed to fetch product data:', error);
        setMessage('Could not load product data.');
        setIsError(true);
      }
    };
    fetchProductData();
  }, [id]);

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
      await axios.put(`http://localhost:3000/api/products/${id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setMessage('Product updated successfully! Redirecting...');
      setTimeout(() => {
        navigate('/my-listings');
      }, 2000);

    } catch (error) {
      setIsError(true);
      if (error.response && error.response.data) {
        setMessage(error.response.data.message);
      } else {
        setMessage('Failed to update product. Please try again.');
      }
    }
  };

  return (
    <div className="form-container">
      <h1>Edit Product</h1>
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
          <label htmlFor="imageUrl">Image URL</label>
          <input type="text" id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleInputChange} />
        </div>
        <button type="submit" className="form-button">Save Changes</button>
      </form>
      {message && (
        <div className={`form-message ${isError ? 'error' : 'success'}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default EditProductPage;

