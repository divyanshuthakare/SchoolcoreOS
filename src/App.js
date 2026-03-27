import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

/* Pages */
import Login from "./Login";
import InstituteSelectionPage from "./Components/Institueselectionpage";
import RoleSelectionPage from "./Components/Rolesselectionpage";
import Dashboard from "./Components/Dashboard";

/* Protected Route Wrapper */
import ProtectedRoute from "./Components/ProtectedRoute";

/* Global Styles */
import "./App.css";


/* ===============================
   MAIN APP COMPONENT
   =============================== */
function App() {
  return (
    <BrowserRouter>

      {/* App wrapper (global layout container) */}
      <div className="app-wrapper">

        <Routes>

          {/* ===============================
             PUBLIC ROUTE
             =============================== */}
          {/* Login page (accessible without authentication) */}
          <Route path="/" element={<Login />} />


          {/* ===============================
             PROTECTED ROUTES
             =============================== */}
          {/* Institute Selection */}
          <Route
            path="/select-institute"
            element={
              <ProtectedRoute>
                <InstituteSelectionPage />
              </ProtectedRoute>
            }
          />

          {/* Role Selection */}
          <Route
            path="/select-role"
            element={
              <ProtectedRoute>
                <RoleSelectionPage />
              </ProtectedRoute>
            }
          />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />


          {/* ===============================
             FALLBACK ROUTE
             =============================== */}
          /*
            If route does not match anything,
            redirect user to login page
          */
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </div>
    </BrowserRouter>
  );
}



export default App;