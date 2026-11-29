import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/courses_/alevel_/chemistry_/aqa")({
  beforeLoad: () => {
    throw redirect({ to: "/courses/alevel/chemistry/aqa/notes" });
  },
});
