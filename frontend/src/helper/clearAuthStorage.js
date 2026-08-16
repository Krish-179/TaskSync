export default function clearAuthStorage() {
  const keys = ["tasksync_user", "tasksync_access_token", "tasksync_refresh_token"];

  keys.forEach((key) => {
    localStorage.removeItem(key);
    sessionStorage.removeItem(key);
  });
}
