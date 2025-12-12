import type { Route } from "../../../.react-router/types/app/routes/+types";

import Round from "../rounds/Round";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Round" },
    { name: "description", content: "Welcome to Guss-Game!" },
  ];
}

export default function RoundPage({ params }: Route.Props<{}>) {
  return <Round id={params.id} />;
}
