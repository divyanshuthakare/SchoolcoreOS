import { useState, useEffect } from "react";


export function useTheme() {

  /* ===============================
     INITIAL STATE
     =============================== */
 
  const [isDark, setIsDark] = useState(
    () => localStorage.getItem("theme") === "dark-mode"
  );


  useEffect(() => {

    const handleStorage = (e) => {
      if (e.key === "theme") {
        setIsDark(e.newValue === "dark-mode");
      }
    };

    window.addEventListener("storage", handleStorage);

    // Cleanup listener on unmount
    return () => window.removeEventListener("storage", handleStorage);

  }, []);


  /* ===============================
     RETURN STATE
     =============================== */
  return { isDark };
}