import type { Route } from "../../../.react-router/types/app/routes/+types";

import Rounds from "../rounds";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Rounds" },
    { name: "description", content: "Welcome to Guss-Game!" },
  ];
}

export default function RoundsPage() {
  return <Rounds />;
}
