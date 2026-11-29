import { Navigate } from "react-router-dom";

export default function RouteAdmin({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token || role !== "admin") {
    return <Navigate to="/connexion" replace />;
  }

  return children;
}
