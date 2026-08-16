export default function requireAuth(navigate, redirectTo = "/") {
  const token = localStorage.getItem("tasksync_access_token");

  if (!token) {
    navigate(redirectTo, { replace: true });
    return false;
  }
 return true;
}
