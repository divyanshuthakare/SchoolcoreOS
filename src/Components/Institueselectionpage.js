import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";

/* Components */
import WelcomeSearch from "./User";
import InstituteList from "./InstituteList";
import Header from "../Components/Header";
import Footer from "../Components/Footer";

/* Global Theme Styles */
import "../Dark.css";


/* ===============================
   INSTITUTE SELECTION PAGE
   =============================== */
export default function InstituteSelectionPage() {

  /* ===============================
     ROUTER HOOKS
     =============================== */
  const { state } = useLocation(); // data from previous page
  const navigate = useNavigate();  // navigation handler


  /* ===============================
     STATE
     =============================== */
  const [searchQuery, setSearchQuery] = useState(""); // search input value


  /* ===============================
     APPLY SAVED THEME
     =============================== */
  /*
    This page does not have a theme toggle button,
    so we apply the saved theme from localStorage.
  */
  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light-mode";

    document.body.classList.remove("dark-mode", "light-mode");
    document.body.classList.add(saved);
  }, []);


  /* ===============================
     USER DATA
     =============================== */
  const user = state?.user;


  /* ===============================
     ROUTE GUARD
     =============================== */
  /*
    If user is not available (e.g., direct URL access),
    redirect to login page.
  */
  if (!user) {
    return <Navigate to="/" replace />;
  }


  /* ===============================
     SEARCH ENABLE LOGIC
     =============================== */
  /*
    Show search bar only when institutes > 5
  */
  const searchEnabled = user.institutes.length > 5;


  /* ===============================
     FILTER INSTITUTES
     =============================== */
  const visibleInstitutes = searchEnabled
    ? user.institutes.filter((inst) =>
        inst.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inst.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inst.type.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : user.institutes;


  /* ===============================
     HANDLE INSTITUTE SELECTION
     =============================== */
  const handleInstituteSelect = (institute) => {

    // Save selected institute
    localStorage.setItem("selectedInstitute", JSON.stringify(institute));

    const instituteRoles = institute.roles ?? [];

    /*
      If only one role → go directly to dashboard
      Else → go to role selection page
    */
    if (instituteRoles.length === 1) {
      const role = instituteRoles[0];

      localStorage.setItem("selectedRole", JSON.stringify(role));

      navigate("/dashboard", {
        state: { user, institute, role },
      });
    } else {
      navigate("/select-role", {
        state: { user, institute },
      });
    }
  };


  /* ===============================
     UI RENDER
     =============================== */
  return (
    <div
      className="institute-selection-page"
      style={{
        minHeight: "100vh",
        backgroundColor: "#F2F2F2",
        paddingBottom: 40,
      }}
    >

      {/* Header */}
      <Header />


      {/* ===============================
         WELCOME + SEARCH BAR
         =============================== */}
      <WelcomeSearch
        name={user.name}
        searchEnabled={searchEnabled}
        searchQuery={searchEnabled ? searchQuery : undefined}
        onSearchChange={searchEnabled ? setSearchQuery : undefined}
      />


      {/* ===============================
         INSTITUTE LIST
         =============================== */}
      <InstituteList
        institutes={visibleInstitutes}
        onSelect={handleInstituteSelect}
      />


      {/* Footer */}
      <Footer />

    </div>
  );
}