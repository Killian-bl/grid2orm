/**
 * @vitest-environment node
 */


import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { action } from "~/routes/users";
import { prisma } from "~/setup/db.server";

beforeAll(async () => {
    await prisma.$connect();
    await prisma.user.deleteMany();
});

afterAll(async () => {
    await prisma.user.deleteMany();
    await prisma.$disconnect();
});

describe("Remix Action /users", () => {
    it("crée un utilisateur", async () => {
        const request = new Request("http://localhost/users", {
            method: "POST",
            body: new URLSearchParams({
                age: "28",
                password: "superpass",
            }),
        });

        const response = await action({ request, params: {}, context: {} as any });

        expect(response.status).toBe(302); // redirect("/users")

        const user = await prisma.user.findFirst({
            where: { password: "superpass" },
        });

        expect(user).not.toBeNull();
        expect(user?.age).toBe(28);
    });

    it("supprime un utilisateur", async () => {

        const created = await prisma.user.create({
            data: { age: 35, password: "delete-me" },
        });

        const request = new Request("http://localhost/users", {
            method: "DELETE",
            body: new URLSearchParams({
                id: created.id.toString(),
            }),
        });

        const response = await action({ request, params: {}, context: {} as any });
        expect(response.status).toBe(302);

        const deleted = await prisma.user.findUnique({
            where: { id: created.id },
        });

        expect(deleted).toBeNull();
    });
});
