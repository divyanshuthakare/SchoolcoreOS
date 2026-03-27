import React from 'react';
import './SearchBar.css';


/* ===============================
   SEARCH BAR COMPONENT
   =============================== */
/*
  Props:
  value    → current input value
  onChange → function to handle input change
*/
function SearchBar({ value, onChange }) {

  /* ===============================
     UI RENDER
     =============================== */
  return (
    <div className="searchbar__wrapper">

      <div className="searchbar__container">

        {/* Search Icon */}
        <img
          src="https://img.icons8.com/ios/24/9e9e9e/search--v1.png"
          alt="search"
          className="searchbar__icon"
        />

        {/* Input Field */}
        <input
          type="text"
          className="searchbar__input"
          placeholder="Search your institute..."

          value={value} /* controlled input */

          /*
            On change:
            pass updated value to parent component
          */
          onChange={(e) => onChange(e.target.value)}
        />

      </div>
    </div>
  );
}


/* ===============================
   EXPORT
   =============================== */
export default SearchBar;