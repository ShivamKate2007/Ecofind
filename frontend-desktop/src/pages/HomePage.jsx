import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import SidePanel from '../components/SidePanel';
import './HomePage.css';

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State for managing filters
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      // Use URLSearchParams to easily build the query string
      const params = new URLSearchParams();
      if (activeSearch) {
        params.append('search', activeSearch);
      }
      if (selectedCategories.length > 0) {
        // The backend supports one category, so we send the first selected one
        params.append('category', selectedCategories[0]);
      }
      
      const response = await axios.get(`http://localhost:3000/api/products?${params.toString()}`);
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };
  
  // Re-fetch products whenever the selected categories or the active search term change
  useEffect(() => {
    fetchProducts();
  }, [selectedCategories, activeSearch]);
  
  // This function is triggered when the user clicks the search button
  const handleSearch = () => {
    setActiveSearch(searchTerm);
  };

  return (
    <div className="homepage-container">
      <div className="filter-controls">
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSearch={handleSearch} />
        <button className="filter-button" onClick={() => setIsPanelOpen(true)}>
          Filter
        </button>
      </div>
      
      <SidePanel 
        isOpen={isPanelOpen} 
        onClose={() => setIsPanelOpen(false)}
        selectedCategories={selectedCategories}
        setSelectedCategories={setSelectedCategories}
      />

      <h1>All Products</h1>
      {loading ? (
        <p>Loading products...</p>
      ) : products.length > 0 ? (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p>No products found matching your criteria.</p>
      )}
    </div>
  );
}

export default HomePage;

