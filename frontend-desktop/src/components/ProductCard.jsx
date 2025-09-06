import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

function ProductCard({ product }) {
  // Fallback image in case the product's image URL is invalid
  const handleImageError = (e) => {
    e.target.src = 'https://placehold.co/600x400/EEE/31343C?text=No+Image';
  };

  return (
    <Link to={`/products/${product.id}`} className="product-card-link">
      <div className="product-card">
        {/* Use a real <img> tag now */}
        <img
          src={product.image_url || 'https://placehold.co/600x400/EEE/31343C?text=No+Image'}
          alt={product.title}
          className="product-image"
          onError={handleImageError}
        />
        <div className="product-card-content">
          <h2 className="product-title">{product.title}</h2>
          <p className="product-price">${parseFloat(product.price).toFixed(2)}</p>
          <p className="product-seller">Sold by: {product.sellerName}</p>
        </div>
      </div>
    </Link>
  );
}

export default ProductCard;

