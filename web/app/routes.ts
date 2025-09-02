import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("units-dashboard", "routes/units-dashboard/index.tsx"),
] satisfies RouteConfig;
