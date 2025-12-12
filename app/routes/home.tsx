import type { Route } from "../../../.react-router/types/app/routes/+types";
import Login from "../login";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Login" },
    { name: "description", content: "Welcome to Guss-Game!" },
  ];
}

export default function HomePage() {
  return <Login />;
}
