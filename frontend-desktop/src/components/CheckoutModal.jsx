import React from 'react';
import './CheckoutModal.css';

function CheckoutModal({ sellerInfo, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-modal-button" onClick={onClose}>&times;</button>
        <h2>Seller's Payment Details</h2>
        <p style={{color: '#666', marginTop: '-1.5rem', marginBottom: '2rem'}}>
          Please use the information below to complete your payment directly with the seller.
        </p>

        <ul className="payment-details-list">
          {Object.entries(sellerInfo).map(([sellerId, data]) => (
            <li key={sellerId} className="payment-info-item">
              {/* **FIX START:** Display all product titles from this seller */}
              <h3 className="payment-info-title">
                For items: "{data.productTitles.join(', ')}"
              </h3>
              {/* **FIX END** */}
              <div className="payment-info-details">
                {data.paymentInfo.account_holder_name ? (
                  <>
                    <p><span>Account Name:</span> {data.paymentInfo.account_holder_name}</p>
                    <p><span>Bank Name:</span> {data.paymentInfo.bank_name}</p>
                    <p><span>Account Number:</span> {data.paymentInfo.account_number}</p>
                    <p><span>IFSC Code:</span> {data.paymentInfo.ifsc_code}</p>
                  </>
                ) : (
                  <p>Bank details not provided.</p>
                )}
                 {data.paymentInfo.upi_id && <p><span>UPI ID:</span> {data.paymentInfo.upi_id}</p>}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default CheckoutModal;

