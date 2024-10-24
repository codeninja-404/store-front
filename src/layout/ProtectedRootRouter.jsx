import { Navigate } from "react-router-dom";
import RootLayout from "./RootLayout";

// Helper function to get a cookie by its name
const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(";").shift();
  return null;
};

const ProtectedRootRouter = () => {
  // Get systemLoginPass and systemuserpass from cookies
  const systemLoginPass = getCookie("systemLoginPass"); // Retrieve from cookies
  const systemuserpass = getCookie("systemuserpass");

  // Check if systemuserpass matches the systemLoginPass
  if (systemuserpass !== systemLoginPass) {
    // If they don't match, navigate to the login page
    return <Navigate to="/landing" />;
  }

  // If the passwords match, render the protected route
  return <RootLayout />;
};

export default ProtectedRootRouter;
