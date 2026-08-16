import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function ProtectedRoute({ role }) {
  const location = useLocation();

  const token =
    localStorage.getItem("tasksync_access_token") ||
    sessionStorage.getItem("tasksync_access_token");

  const userString =
    localStorage.getItem("tasksync_user") ||
    sessionStorage.getItem("tasksync_user");

  const user = userString ? JSON.parse(userString) : null;

  if (!token) {
    const next = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/login?next=${next}`} replace />;
  }

  if (role && user?.role !== role) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
