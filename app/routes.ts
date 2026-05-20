import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("/get-number/:engine", "routes/get-number-wizard.tsx"),
  route("/console/:engine", "routes/otp-console.tsx"),
  route("/admin", "routes/admin-panel.tsx"),
  route("/top-users", "routes/top-users.tsx"),
  route("/daily-mission", "routes/daily-mission.tsx"),
  route("/summary", "routes/summary.tsx"),
  route("/support", "routes/support.tsx"),
  route("/api-access", "routes/api-access.tsx"),
  route("/profile", "routes/profile.tsx"),
  route("/notifications", "routes/notifications.tsx"),
] satisfies RouteConfig;
