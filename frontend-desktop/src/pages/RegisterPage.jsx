import React, { useState } from 'react';
import axios from 'axios';
import './Form.css'; // Import the shared form styles

function RegisterPage() {
  // State to hold form input values
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });

  // State to manage messages (e.g., success or error)
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  // Handle input changes and update state
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default browser form submission
    setMessage(''); // Clear previous messages
    setIsError(false);

    try {
      // Send a POST request to the backend register endpoint
      const response = await axios.post('http://localhost:3000/api/register', formData);
      setMessage(response.data.message); // Set success message from API
    } catch (error) {
      setIsError(true);
      if (error.response && error.response.data) {
        setMessage(error.response.data.message); // Set error message from API
      } else {
        setMessage('Registration failed. Please try again later.');
      }
    }
  };

  return (
    <div className="form-container">
      <h1>Create an Account</h1>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            value={formData.username}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            required
          />
        </div>
        <button type="submit" className="form-button">Register</button>
      </form>
      {message && (
        <div className={`form-message ${isError ? 'error' : 'success'}`}>
          {message}
        </div>
      )}
    </div>
  );
}

export default RegisterPage;

