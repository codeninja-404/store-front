import { Navigate, useNavigate } from "react-router-dom";

import { jwtDecode } from "jwt-decode";
import { useSelector } from "react-redux";
import DashboardLayout from "./DashboardLayout";

const ProtectedRouter = () => {
  const navigate = useNavigate();
  const { token: authToken } = useSelector((state) => state.auth);
  const token = localStorage.getItem("clutterAdminToken");

  if (authToken || token) {
    const decodedToken = jwtDecode(authToken || token || "");
    const currentTime = Date.now() / 1000;

    if (decodedToken.exp < currentTime) {
      localStorage.removeItem("clutterAdminToken");
      navigate("/login");
    }
  }

  return authToken || token ? (
    <DashboardLayout></DashboardLayout>
  ) : (
    <Navigate to="/" />
  );
};
export default ProtectedRouter;
