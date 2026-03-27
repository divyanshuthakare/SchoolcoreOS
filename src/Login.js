import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import "./Dark.css";
import { authenticate } from "./data/Users";

// Two logo variants — swap paths to match your actual asset filenames
import logoLight from "./assets/Black.svg";   // shown in light mode
import logoDark  from "./assets/White.svg";   // shown in dark mode

// ── Icon components ───────────────────────────────────────────
const AlertIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const MoonIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
  </svg>
);

const SunIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

// ── Inline error style ────────────────────────────────────────
const errorStyle = {
  fontSize: "13px",
  color: "#dc2626",
  textAlign: "center",
  marginTop: "-2px",
  lineHeight: "1.5",
};

// ─────────────────────────────────────────────────────────────
export default function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);
  const [isDark, setIsDark]     = useState(false);

  // ── Apply saved theme on mount ─────────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem("theme") || "light-mode";
    document.body.classList.remove("dark-mode", "light-mode");
    document.body.classList.add(saved);
    setIsDark(saved === "dark-mode");
  }, []);

  // ── Toggle theme ───────────────────────────────────────────
  const toggleTheme = () => {
    const next = isDark ? "light-mode" : "dark-mode";
    document.body.classList.remove("dark-mode", "light-mode");
    document.body.classList.add(next);
    localStorage.setItem("theme", next);
    setIsDark(!isDark);
    // isDark state update above is enough to re-render the logo
    // immediately — no extra work needed.
  };

  // ── Persist session to localStorage ───────────────────────
  const persistSession = (user, institute = null, role = null) => {
    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("user", JSON.stringify(user));
    if (institute) localStorage.setItem("selectedInstitute", JSON.stringify(institute));
    if (role)      localStorage.setItem("selectedRole",      JSON.stringify(role));
  };

  // ── Decision router ────────────────────────────────────────
  const routeUser = (user) => {
    const { institutes } = user;

    if (institutes.length === 0) {
      setError("Your account is not associated with any institute.");
      return;
    }

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("user", JSON.stringify(user));

    if (institutes.length > 1) {
      const searchEnabled = institutes.length >= 3;
      persistSession(user);
      navigate("/select-institute", {
        state: { user, searchEnabled },
        replace: true,
      });
      return;
    }

    const singleInstitute  = institutes[0];
    const instituteRoles   = singleInstitute.roles ?? [];

    if (instituteRoles.length === 1) {
      persistSession(user, singleInstitute, instituteRoles[0]);
      navigate("/dashboard", {
        state: { user, institute: singleInstitute, role: instituteRoles[0] },
        replace: true,
      });
      return;
    }

    persistSession(user);
    navigate("/select-role", {
      state: { user, institute: singleInstitute },
      replace: true,
    });
  };

  // ── Submit handler ─────────────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!username.trim() || !password) {
      setError("Please enter both username and password.");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const user = authenticate(username, password);
      setLoading(false);

      if (!user) {
        setError("Incorrect credentials. Please try again.");
        return;
      }

      routeUser(user);
    }, 400);
  };

  // ── Render ─────────────────────────────────────────────────
  return (
    <div className="page-wrapper">
      {/* Top-right icon buttons */}
      <div className="top-right-icons">
        <button className="icon-btn" aria-label="Alerts">
          <AlertIcon />
        </button>
        <button
          className="icon-btn"
          aria-label="Toggle dark mode"
          onClick={toggleTheme}
        >
          {isDark ? <SunIcon /> : <MoonIcon />}
        </button>
      </div>

      {/* Login card */}
      <div className="login-card">
        <div className="card-logo">
          {/* Logo switches instantly when isDark state changes */}
          <img
            src={isDark ? logoDark : logoLight}   // ← dynamic logo source
            alt="SchoolCoreOS"
            className="logo-img"
          />
        </div>

        <h1 className="card-title">SchoolCoreOS</h1>

        <form className="card-form" onSubmit={handleSubmit} noValidate>
          <input
            className="input-field"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
            disabled={loading}
          />
          <input
            className="input-field"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            disabled={loading}
          />

          {error && <p style={errorStyle}>{error}</p>}

          <button className="continue-btn" type="submit" disabled={loading}>
            {loading ? "Verifying…" : "Continue"}
          </button>
        </form>
      </div>

      {/* Footer */}
      <p className="footer-text">
        By continuing, you agree to our{" "}
        <a href="#terms" className="footer-link">
          Terms &amp; Privacy Policy
        </a>
      </p>
    </div>
  );
}