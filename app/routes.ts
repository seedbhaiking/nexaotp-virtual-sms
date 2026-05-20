import { type RouteConfig, index, prefix, route } from "@react-router/dev/routes";

const isDev = import.meta.env.MODE === "development";

export default [
  index("routes/home.tsx"),
  route("/get-number", "routes/get-number-wizard.tsx"),
  route("/console", "routes/otp-console.tsx"),
  route("/admin", "routes/admin-panel.tsx"),
] satisfies RouteConfig;
