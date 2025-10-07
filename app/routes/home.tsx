import type { Route } from "./+types/home";
import { redirect } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Grid2ORM - Users" },
    { name: "description", content: "User management with AG Grid and Prisma" },
  ];
}

export function loader() {
  return redirect("/users");
}
