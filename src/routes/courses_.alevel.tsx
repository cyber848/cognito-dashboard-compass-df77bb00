import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/courses_/alevel")({
  beforeLoad: () => {
    throw redirect({ to: "/courses/alevel/physics/aqa/notes" });
  },
});
