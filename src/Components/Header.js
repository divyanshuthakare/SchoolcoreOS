import React from 'react';
import './Header.css';

/* Custom hook for theme (dark / light mode) */
import { useTheme } from '../Components/Usetheme';

/* Logo variants */
import logoLight from '../assets/Black.svg'; // used in light mode
import logoDark  from '../assets/White.svg'; // used in dark mode


/* ===============================
   HELPER FUNCTION: GET INITIALS
   =============================== */
/*
  Extracts up to 2 initials from a full name
  Example:
  "John Doe" → "JD"
  "Alice" → "A"
*/
function getInitials(name = "") {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) return "";

  return words
    .slice(0, 2)                    // take first two words only
    .map((w) => w[0].toUpperCase()) // get first letter and uppercase
    .join("");
}


/* ===============================
   HEADER COMPONENT
   =============================== */
function Header({ userInitials }) {

  /* Get current theme state */
  // isDark is read from localStorage (no UI flicker)
  const { isDark } = useTheme();


  /* ===============================
     USER INITIALS LOGIC
     =============================== */
  const initials =
    userInitials ||                 // use prop if provided
    (() => {
      try {
        // fallback: get user from localStorage
        const user = JSON.parse(localStorage.getItem("user") || "{}");

        return getInitials(user.name);
      } catch {
        // fallback if JSON parsing fails
        return "";
      }
    })();


  /* ===============================
     UI RENDER
     =============================== */
  return (
    <header className="header">

      {/* Logo + Brand */}
      <div className="header__logo-group">
        <img
          src={isDark ? logoDark : logoLight} // switch logo based on theme
          alt="SchoolCoreOS Logo"
          className="header__logo-img"
        />
        <span className="header__brand">SchoolCoreOS</span>
      </div>

      {/* User Avatar with initials */}
      <div className="header__avatar">
        <span className="header__avatar-text">
          {initials}
        </span>
      </div>

    </header>
  );
}


/* ===============================
   EXPORT
   =============================== */
export default Header;