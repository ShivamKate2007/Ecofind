import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './DashboardPage.css';
import './Form.css';

// A component for the user profile section
const UserProfile = ({ token }) => {
  const [profile, setProfile] = useState({ username: '', email: '' });
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) return;
      try {
        const response = await axios.get('http://localhost:3000/api/profile', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(response.data);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      }
    };
    fetchProfile();
  }, [token]);

  const handleInputChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsError(false);
    try {
      await axios.put('http://localhost:3000/api/profile', profile, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessage('Profile updated successfully!');
      setIsError(false);
      setIsEditing(false);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to update profile.');
      setIsError(true);
    }
  };

  return (
    <div className="dashboard-section">
      <h2>My Profile</h2>
      {message && <div className={`form-message ${isError ? 'error' : 'success'}`}>{message}</div>}
      {!isEditing ? (
        <div className="profile-display">
          <div className="profile-info">
            <p><span>Username:</span> {profile.username}</p>
            <p><span>Email:</span> {profile.email}</p>
          </div>
          <button onClick={() => setIsEditing(true)} className="edit-profile-button">Edit Profile</button>
        </div>
      ) : (
        <form onSubmit={handleUpdateProfile} className="profile-edit-form">
          {/* Form fields for username and email */}
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" name="username" value={profile.username} onChange={handleInputChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" value={profile.email} onChange={handleInputChange} required />
          </div>
          <div className="form-actions">
            <button type="submit" className="form-button">Save Changes</button>
            <button type="button" onClick={() => setIsEditing(false)} className="form-button secondary">Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
};

// A component for the payment information section
const PaymentInfo = ({ token }) => {
    const [paymentInfo, setPaymentInfo] = useState({
        account_holder_name: '', bank_name: '', account_number: '', ifsc_code: '', upi_id: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    useEffect(() => {
        const fetchPaymentInfo = async () => {
            if (!token) return;
            try {
                const response = await axios.get('http://localhost:3000/api/payment-info', {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (response.data) {
                    setPaymentInfo(response.data);
                }
            } catch (error) {
                console.error('Failed to fetch payment info:', error);
            }
        };
        fetchPaymentInfo();
    }, [token]);

    const handleInputChange = (e) => {
        setPaymentInfo({ ...paymentInfo, [e.target.name]: e.target.value });
    };

    const handleUpdatePayment = async (e) => {
        e.preventDefault();
        setMessage('');
        setIsError(false);
        try {
            await axios.put('http://localhost:3000/api/payment-info', paymentInfo, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setMessage('Payment information updated successfully!');
            setIsError(false);
            setIsEditing(false);
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to update payment info.');
            setIsError(true);
        }
    };
    
    const hasData = paymentInfo.account_holder_name || paymentInfo.upi_id;

    return (
        <div className="dashboard-section">
            <h2>Payment Information</h2>
            <p style={{color: '#666', marginTop: '-1rem', marginBottom: '2rem'}}>This information will be shown to buyers when they proceed to checkout.</p>
            {message && <div className={`form-message ${isError ? 'error' : 'success'}`}>{message}</div>}
            {!isEditing ? (
                 <div className="profile-display">
                    <div className="profile-info">
                        <p><span>Account Name:</span> {paymentInfo.account_holder_name || 'Not set'}</p>
                        <p><span>Bank Name:</span> {paymentInfo.bank_name || 'Not set'}</p>
                        <p><span>Account Number:</span> {paymentInfo.account_number || 'Not set'}</p>
                        <p><span>IFSC Code:</span> {paymentInfo.ifsc_code || 'Not set'}</p>
                        <p><span>UPI ID:</span> {paymentInfo.upi_id || 'Not set'}</p>
                    </div>
                    <button onClick={() => setIsEditing(true)} className="edit-profile-button">{hasData ? 'Edit Info' : 'Add Info'}</button>
                </div>
            ) : (
                <form onSubmit={handleUpdatePayment} className="profile-edit-form">
                    <div className="form-group">
                        <label htmlFor="account_holder_name">Account Holder Name</label>
                        <input type="text" name="account_holder_name" value={paymentInfo.account_holder_name} onChange={handleInputChange}/>
                    </div>
                     <div className="form-group">
                        <label htmlFor="bank_name">Bank Name</label>
                        <input type="text" name="bank_name" value={paymentInfo.bank_name} onChange={handleInputChange}/>
                    </div>
                     <div className="form-group">
                        <label htmlFor="account_number">Account Number</label>
                        <input type="text" name="account_number" value={paymentInfo.account_number} onChange={handleInputChange}/>
                    </div>
                     <div className="form-group">
                        <label htmlFor="ifsc_code">IFSC Code</label>
                        <input type="text" name="ifsc_code" value={paymentInfo.ifsc_code} onChange={handleInputChange}/>
                    </div>
                     <div className="form-group">
                        <label htmlFor="upi_id">UPI ID (e.g., yourname@bank)</label>
                        <input type="text" name="upi_id" value={paymentInfo.upi_id} onChange={handleInputChange}/>
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="form-button">Save Payment Info</button>
                        <button type="button" onClick={() => setIsEditing(false)} className="form-button secondary">Cancel</button>
                    </div>
                </form>
            )}
        </div>
    );
};


function DashboardPage() {
  const { token } = useAuth();
  
  return (
    <div className="dashboard-container">
      <h1>User Dashboard</h1>
      <UserProfile token={token} />
      <PaymentInfo token={token} />
    </div>
  );
}

export default DashboardPage;

