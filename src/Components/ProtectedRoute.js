import { useEffect } from "react";
import { Navigate, useNavigate } from "react-router-dom";


/* ===============================
   PROTECTED ROUTE COMPONENT
   =============================== */
/*
  Purpose:
  - Prevent access to protected pages if user is not logged in
  - Handle browser back-button after logout
*/
const ProtectedRoute = ({ children }) => {

  /* ===============================
     AUTH CHECK
     =============================== */
  // Check login status from localStorage
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const navigate = useNavigate();


  /* ===============================
     BACK BUTTON CONTROL
     =============================== */
  useEffect(() => {

    /*
      Push a duplicate history entry
      → Prevents user from going back to protected page after logout
    */
    window.history.pushState(null, "", window.location.href);


    /*
      Handle browser back button
      If user is logged out → force redirect to login page
    */
    const handlePopState = () => {
      if (!localStorage.getItem("isLoggedIn")) {
        navigate("/", { replace: true });
      }
    };

    // Add event listener
    window.addEventListener("popstate", handlePopState);

    // Cleanup on unmount
    return () => window.removeEventListener("popstate", handlePopState);

  }, [navigate]);


  /* ===============================
     ROUTE GUARD
     =============================== */
  /*
    If not logged in → redirect to login page
  */
  if (!isLoggedIn) {
    return <Navigate to="/" replace />;
  }


  /* ===============================
     RENDER CHILD COMPONENT
     =============================== */
  return children;
};


/* ===============================
   EXPORT
   =============================== */
export default ProtectedRoute;