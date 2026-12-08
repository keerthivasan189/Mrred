// The original auth provider returns visitors to the homepage or /login.
const authResult = new URLSearchParams(location.hash.slice(1));
if (authResult.has("access_token") || authResult.has("error")) {
  const target = authResult.get("type") === "recovery" ? "/portal/reset-password" : "/portal/login";
  if (location.pathname !== target) location.replace(target + location.search + location.hash);
}
