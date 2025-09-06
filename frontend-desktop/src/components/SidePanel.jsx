import React from 'react';
import { availableCategories } from '../utils/categories'; // Import from the new central file
import './SidePanel.css';

function SidePanel({ isOpen, onClose, selectedCategories, setSelectedCategories }) {

  const handleCheckboxChange = (category) => {
    // We will select only one category at a time.
    setSelectedCategories(prev =>
      prev.includes(category) ? [] : [category]
    );
  };

  return (
    <>
      {/* This dark overlay appears behind the panel */}
      <div className={`side-panel-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose}></div>
      
      <div className={`side-panel ${isOpen ? 'open' : ''}`}>
        <button className="close-panel-button" onClick={onClose}>&times;</button>
        <h3>Filter by Category</h3>
        <ul className="category-list">
          {availableCategories.map(category => (
            <li key={category} className="category-item">
              <input
                type="checkbox"
                id={category}
                name={category}
                checked={selectedCategories.includes(category)}
                onChange={() => handleCheckboxChange(category)}
              />
              <label htmlFor={category}>{category}</label>
            </li>
          ))}
        </ul>
        <button className="apply-filters-button" onClick={onClose}>Apply Filters</button>
      </div>
    </>
  );
}

export default SidePanel;

