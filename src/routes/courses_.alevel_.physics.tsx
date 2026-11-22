import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/courses_/alevel_/physics")({
  beforeLoad: () => {
    throw redirect({ to: "/courses/alevel/physics/aqa/notes" });
  },
});
