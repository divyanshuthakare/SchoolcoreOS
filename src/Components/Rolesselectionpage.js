import React, { useEffect } from "react";
import { useLocation, useNavigate, Navigate } from "react-router-dom";

/* Styles */
import "./Rolesselectionpage.css";
import "../Dark.css";

/* Components */
import Header from "./Header";


/* ===============================
   ICON COMPONENTS (INLINE SVG)
   =============================== */

/* Back arrow icon */
const ArrowLeft = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="#1a2b4a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

/* Location pin icon */
const PinIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="#5a6a80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

/* Verified badge icon */
const VerifiedBadge = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 48 48">
    <polygon fill="#42a5f5" points="29.62,3 33.053,8.308 39.367,8.624 39.686,14.937 44.997,18.367 42.116,23.995 45,29.62 39.692,33.053 39.376,39.367 33.063,39.686 29.633,44.997 24.005,42.116 18.38,45 14.947,39.692 8.633,39.376 8.314,33.063 3.003,29.633 5.884,24.005 3,18.38 8.308,14.947 8.624,8.633 14.937,8.314 18.367,3.003 23.995,5.884"></polygon>
    <polygon fill="#fff" points="21.396,31.255 14.899,24.76 17.021,22.639 21.428,27.046 30.996,17.772 33.084,19.926"></polygon>
  </svg>
);

/* Right arrow icon */
const ChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="#1a2b4a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    style={{ opacity: 0.55 }}>
    <polyline points="9 18 15 12 9 6" />
  </svg>
);


/* ===============================
   ROLE ICONS (PER ROLE)
   =============================== */

/* Admin icon */
const AdminIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="#27ae60" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <circle cx="12" cy="10" r="2.5" />
    <path d="M8.5 16c.5-2 2-3 3.5-3s3 1 3.5 3" />
  </svg>
);

/* Principal icon */
const PrincipalIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="#8b5cf6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="9" r="5" />
    <path d="M7 14l-2 7 7-3 7 3-2-7" />
    <polyline points="9,9 12,6 12,12" />
  </svg>
);

/* Teacher icon */
const TeacherIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="#2d84c8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 22 8 12 14 2 8 12 2" />
    <path d="M6 10v5c0 2.2 2.7 4 6 4s6-1.8 6-4v-5" />
  </svg>
);

/* Parent icon */
const ParentIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="#e07b39" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="7" r="3" />
    <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
  </svg>
);

/* Student icon */
const StudentIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="#e91e8c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
  </svg>
);

/* Default icon (fallback) */
const DefaultRoleIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
    stroke="#6b7280" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
  </svg>
);


/* ===============================
   ROLE METADATA CONFIG
   =============================== */
/*
  Maps role keys → UI config (label, description, icon)
*/
const ROLE_META = {
  Admin: {
    label: "Admin",
    desc: "Full system access",
    Icon: AdminIcon,
    iconClass: "role-card__icon--admin",
  },
  Principal: {
    label: "Principal",
    desc: "Institute oversight",
    Icon: PrincipalIcon,
    iconClass: "role-card__icon--principal",
  },
  Teacher: {
    label: "Teacher",
    desc: "Class & grading",
    Icon: TeacherIcon,
    iconClass: "role-card__icon--teacher",
  },
  Parent: {
    label: "Parent",
    desc: "Child progress",
    Icon: ParentIcon,
    iconClass: "role-card__icon--parent",
  },
  Student: {
    label: "Student",
    desc: "Academics & activities",
    Icon: StudentIcon,
    iconClass: "role-card__icon--student",
  },
};


/* ===============================
   ROLE SELECTION PAGE
   =============================== */
export default function RoleSelectionPage() {

  /* Router hooks */
  const { state } = useLocation();
  const navigate = useNavigate();


  /* ===============================
     APPLY THEME
     =============================== */
  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light-mode";

    document.body.classList.remove("dark-mode", "light-mode");
    document.body.classList.add(saved);
  }, []);


  /* ===============================
     ROUTE GUARD
     =============================== */
  if (!state?.user || !state?.institute) {
    return <Navigate to="/" replace />;
  }

  const { user, institute } = state;


  /* ===============================
     PREPARE ROLE DATA
     =============================== */
  const rolesToShow = (institute.roles ?? []).map((roleKey) => ({
    key: roleKey,
    ...(ROLE_META[roleKey] || {
      label: roleKey,
      desc: "Access your dashboard",
      Icon: DefaultRoleIcon,
      iconClass: "",
    }),
  }));


  /* ===============================
     HANDLE ROLE SELECTION
     =============================== */
  const handleRoleSelect = (role) => {
    localStorage.setItem("selectedRole", JSON.stringify(role));

    navigate("/dashboard", {
      state: { user, institute, role },
    });
  };


  /* ===============================
     UI RENDER
     =============================== */
  return (
    <>
      <Header />

      <div className="role-page">

        {/* Change Institute */}
        <button
          className="role-page__change-btn"
          onClick={() => navigate("/select-institute", { state: { user } })}
        >
          <ArrowLeft />
          Change Institute
        </button>


        {/* Selected Institute */}
        <div className="role-page__institute-card">
          <img
            src={institute.logo}
            alt={institute.name}
            className="role-page__institute-logo"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          <div className="role-page__institute-info">
            <p className="role-page__institute-name">{institute.name}</p>
            <p className="role-page__institute-location">
              <PinIcon />
              {institute.location}
            </p>
          </div>

          <VerifiedBadge />
        </div>


        {/* Title */}
        <div className="role-page__title-block">
          <h1 className="role-page__title">Choose Your Role</h1>
          <p className="role-page__subtitle">
            Select how you'd like to access {institute.name}
          </p>
        </div>


        {/* Role Cards */}
        <div className="role-page__list">
          {rolesToShow.map(({ key, label, desc, Icon, iconClass }) => (
            <div
              key={key}
              className="role-card"
              onClick={() => handleRoleSelect(key)}

              /* accessibility */
              role="button"
              tabIndex={0}
              onKeyDown={(e) =>
                e.key === "Enter" && handleRoleSelect(key)
              }
            >
              <div className="role-card__left">
                <div className={`role-card__icon ${iconClass}`}>
                  <Icon />
                </div>

                <div>
                  <div className="role-card__label">{label}</div>
                  <div className="role-card__desc">{desc}</div>
                </div>
              </div>

              <div className="role-card__arrow">
                <ChevronRight />
              </div>
            </div>
          ))}
        </div>


        {/* Footer Hint */}
        <p className="role-page__footer-hint">
          Can't find your role? Contact your institute administrator or email us at{" "}
          <a href="mailto:support@schoolcoreos.com">
            support@schoolcoreos.com
          </a>
        </p>

      </div>
    </>
  );
}