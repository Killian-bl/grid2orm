import type { Route } from "./+types/users";
import { prisma } from "~/setup/db.server";
import { redirect } from "react-router";
import { UsersForm } from "~/components/users/UsersForm";
import { UsersGrid } from "~/components/users/UsersGrid";
import { getFormValue } from "~/utils/form";

export async function loader({}: Route.LoaderArgs) {
  const users = await prisma.user.findMany();
  return { users };
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();

  if (request.method === "DELETE") {
    await prisma.user.delete({
      where: { id: parseInt(getFormValue(formData, "id")) },
    });

    return redirect("/users");
  }

  await prisma.user.create({
    data: {
      age: parseInt(getFormValue(formData, "age")),
      password: getFormValue(formData, "password"),
    },
  });

  return redirect("/users");
}

export default function Users({ loaderData }: Route.ComponentProps) {
  const { users } = loaderData;

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            User Management
          </h1>
          <p className="text-gray-600">Manage your users with ease</p>
        </div>
        <UsersForm />
        <UsersGrid users={users} />
      </div>
    </main>
  );
}
