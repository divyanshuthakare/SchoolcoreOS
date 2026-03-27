import React, { useState } from 'react';
import './InstituteCard.css';
import locationIcon from "../assets/location.svg";


/* ===============================
   INSTITUTE CARD COMPONENT
   =============================== */

function InstituteCard({ institute, onSelect }) {

  /* ===============================
     HOVER STATE
     =============================== */
  const [hovered, setHovered] = useState(false);


  /* ===============================
     CLICK HANDLER
     =============================== */
  /*
    Trigger parent callback when card is clicked
  */
  const handleClick = () => {
    if (onSelect) onSelect(institute);
  };


  /* ===============================
     UI RENDER
     =============================== */
  return (
    <div
      className={`institute-card ${hovered ? 'institute-card--hovered' : ''}`}

      /* Hover events to toggle styles */
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}

      /* Click event */
      onClick={handleClick}
    >

      {/* ===============================
         LOGO
         =============================== */}
      <div className="institute-card__logo-wrap">
        <img
          src={institute.logo}
          alt={institute.name}
          className="institute-card__logo"
        />
      </div>


      {/* ===============================
         INSTITUTE INFO
         =============================== */}
      <div className="institute-card__info">

        {/* Institute Name */}
        <span className="institute-card__name">
          {institute.name}
        </span>

        {/* Location */}
        <span className="institute-card__location">
          <img
            src={locationIcon}
            alt="location"
            className="institute-card__location-icon"
          />
          {institute.location}
        </span>
      </div>


      {/* ===============================
         RIGHT SECTION (TYPE + ARROW)
         =============================== */}
      <div className="institute-card__right">

        {/* Institute Type */}
        <span className="institute-card__type">
          {institute.type}
        </span>

        {/* Arrow Button */}
        <div
          className={`institute-card__arrow-btn ${hovered ? 'institute-card__arrow-btn--hovered' : ''
            }`}
        >
          <img
            src="https://img.icons8.com/ios/20/1a1a2e/chevron-right.png"
            alt="arrow"
            className="institute-card__arrow-icon"
          />
        </div>

      </div>
    </div>
  );
}


/* ===============================
   EXPORT
   =============================== */
export default InstituteCard;