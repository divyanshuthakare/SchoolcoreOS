import React, { useEffect } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";

/* Styles */
import "./Dashboard.css";
import "./LogoutBar.css";
import "../Dark.css";

/* Components */
import Header from "./Header";

export default function Dashboard() {

  /* ===============================
     ROUTER HOOKS
     =============================== */
  const { state } = useLocation(); // data passed from previous page
  const navigate = useNavigate();  // for navigation


  /* ===============================
     APPLY SAVED THEME (DARK / LIGHT)
     =============================== */
  useEffect(() => {
    // get theme from localStorage (default = light-mode)
    const saved = localStorage.getItem("theme") || "light-mode";

    // remove any existing theme classes
    document.body.classList.remove("dark-mode", "light-mode");

    // apply saved theme
    document.body.classList.add(saved);
  }, []);


  /* ===============================
     ROUTE GUARD (PROTECTION)
     =============================== */
  // If user directly opens dashboard without login → redirect to login
  if (!state?.user || !state?.institute || !state?.role) {
    return <Navigate to="/" replace />;
  }

  // destructuring session data
  const { user, institute, role } = state;


  /* ===============================
     LOGOUT FUNCTION
     =============================== */
  const handleLogout = () => {

    // clear all session-related data
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    localStorage.removeItem("selectedInstitute");
    localStorage.removeItem("selectedRole");

    // redirect to login page
    navigate("/", { replace: true });
  };


  /* ===============================
     DASHBOARD STATS DATA
     =============================== */
  const stats = [
    {
      id: 1,
      count: "08",
      label: "Active Institutes",
      description:
        "Institutes actively operating and using the platform for daily management.",
      colorClass: "card--blue",
    },
    {
      id: 2,
      count: "05",
      label: "Inactive Institutes",
      description:
        "Institutes currently inactive and not participating in system operations.",
      colorClass: "card--green",
    },
    {
      id: 3,
      count: "15+",
      label: "Total Modules",
      description:
        "Complete set of features enabling academic and administrative workflows.",
      colorClass: "card--orange",
    },
    {
      id: 4,
      count: "50+",
      label: "Total Users",
      description:
        "All registered users across institutes using the platform services.",
      colorClass: "card--purple",
    },
  ];


  /* ===============================
     UI RENDER
     =============================== */
  return (
    <div className="dashboard-page">

      {/* Header Component */}
      <Header />


      {/* ===============================
         LOGOUT BAR (Below Header)
         =============================== */}
      <div className="logout-bar">
        <button
          className="logout-bar__btn"
          onClick={handleLogout}
          aria-label="Logout"
        >
          {/* Logout Icon */}
          <svg
            className="logout-bar__icon"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>

          Logout
        </button>
      </div>


      {/* ===============================
         MAIN DASHBOARD CONTENT
         =============================== */}
      <main className="dashboard-main">

        {/* Welcome Title */}
        <h1 className="dashboard-main__title">
          Welcome to SchoolCoreOS
          <br />
          {user.name} !
        </h1>


        {/* ===============================
           STATS GRID
           =============================== */}
        <div className="stats-grid">

          {/* Loop through stats */}
          {stats.map((stat) => (
            <div
              key={stat.id}
              className={`stat-card ${stat.colorClass}`} // dynamic color
            >
              <div className="stat-card__count">{stat.count}</div>
              <div className="stat-card__label">{stat.label}</div>
              <p className="stat-card__description">
                {stat.description}
              </p>
            </div>
          ))}

        </div>
      </main>
    </div>
  );
}