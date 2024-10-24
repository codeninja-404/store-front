import { useEffect } from "react";

// Helper function to set a cookie
const setCookie = (name, value, days) => {
  let expires = "";
  if (days) {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    expires = "; expires=" + date.toUTCString();
  }
  document.cookie = name + "=" + (value || "") + expires + "; path=/";
};

// Helper function to check if a cookie exists
const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
};

// The AppInitializer component
const AppInitializer = ({ children }) => {
  useEffect(() => {
    // Check if the system login pass cookie is already set
    const existingPass = getCookie("systemLoginPass");

    // If cookie is not set, set it for 10 years
    if (!existingPass) {
      setCookie("systemLoginPass", "mAsterStorage&123", 3650); // 10 years
    }
  }, []);

  return children;
};

export default AppInitializer;
