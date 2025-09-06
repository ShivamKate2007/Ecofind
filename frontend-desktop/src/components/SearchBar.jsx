import React from 'react';
import './SearchBar.css';

function SearchBar({ searchTerm, setSearchTerm, onSearch }) {
  // Allow searching by pressing Enter key
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="search-bar-container">
      <input
        type="text"
        placeholder="Search by keyword..."
        className="search-input"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button className="search-button" onClick={onSearch}>Search</button>
    </div>
  );
}

export default SearchBar;
