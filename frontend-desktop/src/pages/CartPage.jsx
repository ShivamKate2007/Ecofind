import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import CheckoutModal from '../components/CheckoutModal'; // Import the new modal
import './CartPage.css';

function CartPage() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [sellerInfo, setSellerInfo] = useState({});
  const { token } = useAuth();

  const fetchCartItems = async () => {
    if (!token) return;
    try {
      const response = await axios.get('http://localhost:3000/api/cart', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems(response.data);
    } catch (error) {
      console.error('Failed to fetch cart items:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCartItems();
  }, [token]);

  const handleRemoveItem = async (cartId) => {
    try {
      await axios.delete(`http://localhost:3000/api/cart/${cartId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCartItems();
    } catch (error) { // **FIX: Added the missing opening curly brace here**
      console.error('Failed to remove item:', error);
      alert('Could not remove item from cart.');
    }
  };
  
  const handleProceedToCheckout = async () => {
    const info = {};
    
    // Group items by seller to handle multiple items from one seller
    const itemsBySeller = cartItems.reduce((acc, item) => {
        acc[item.seller_id] = acc[item.seller_id] || [];
        acc[item.seller_id].push(item.title);
        return acc;
    }, {});

    const sellerIds = Object.keys(itemsBySeller);

    await Promise.all(
        sellerIds.map(async (sellerId) => {
            try {
                const response = await axios.get(`http://localhost:3000/api/payment-info/${sellerId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                // Store payment info and a list of all product titles for this seller
                info[sellerId] = {
                    paymentInfo: response.data,
                    productTitles: itemsBySeller[sellerId]
                };
            } catch (error) {
                console.error(`Failed to fetch payment info for seller ${sellerId}`, error);
            }
        })
    );

    setSellerInfo(info);
    setShowCheckoutModal(true);
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => total + parseFloat(item.price), 0).toFixed(2);
  };

  if (loading) return <div>Loading your cart...</div>;

  return (
    <div className="cart-container">
      <h1>My Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p className="empty-cart-message">Your cart is empty.</p>
      ) : (
        <>
          <ul className="cart-items-list">
            {cartItems.map((item) => (
              <li key={item.cart_id} className="cart-item">
                <img
                  src={item.image_url || 'https://placehold.co/150x150/EEE/31343C?text=No+Image'}
                  alt={item.title}
                  className="cart-item-image"
                />
                <div className="cart-item-details">
                  <h2 className="cart-item-title">{item.title}</h2>
                  <p className="cart-item-price">${parseFloat(item.price).toFixed(2)}</p>
                </div>
                <button onClick={() => handleRemoveItem(item.cart_id)} className="remove-item-button">Remove</button>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <p className="total-price">Total: ${calculateTotal()}</p>
            <button onClick={handleProceedToCheckout} className="checkout-button">Proceed to Checkout</button>
          </div>
        </>
      )}
      {/* Conditionally render the modal */}
      {showCheckoutModal && <CheckoutModal sellerInfo={sellerInfo} onClose={() => setShowCheckoutModal(false)} />}
    </div>
  );
}

export default CartPage;

