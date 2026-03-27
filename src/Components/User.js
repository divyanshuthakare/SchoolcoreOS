import React from "react";
import SearchBar from "./SearchBar";
import "./User.css";

/* Theme hook */
import { useTheme } from "../Components/Usetheme";


/* ===============================
   WELCOME SEARCH COMPONENT
   =============================== */

export default function WelcomeSearch({
  name,
  searchEnabled = false,
  searchQuery = "",
  onSearchChange,
}) {

  /* ===============================
     THEME STATE
     =============================== */
  const { isDark } = useTheme();


  /* ===============================
     APPLY THEME CLASS TO BODY
     =============================== */
  
  React.useEffect(() => {
    document.body.classList.toggle("dark-mode", isDark);
    document.body.classList.toggle("light-mode", !isDark);
  }, [isDark]);


  /* ===============================
     UI RENDER
     =============================== */
  return (
    <div className="welcome-container">

      {/* Greeting */}
      <h1 className="welcome-title">
        Hi, {name}! 👋
      </h1>


      {/* Subtitle */}
      <p className="welcome-subtitle">
        Select your institute to access your personalized dashboard
      </p>


      {/* ===============================
         SEARCH BAR (CONDITIONAL)
         =============================== */}
      {searchEnabled && (
        <div className="search-box">

          {/* SearchBar Component */}
          <SearchBar
            value={searchQuery}
            onChange={onSearchChange}
          />

        </div>
      )}

    </div>
  );
}