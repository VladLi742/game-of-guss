import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("rounds", "routes/rounds.tsx"),
    route("rounds/:id", "routes/round.tsx"),
] satisfies RouteConfig;
