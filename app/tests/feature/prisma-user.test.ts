import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { PrismaClient } from "@prisma-app/client";

const prisma = new PrismaClient();

describe("Prisma - User model", () => {
    beforeAll(async () => {
        await prisma.user.deleteMany();
    });

    afterAll(async () => {
        await prisma.$disconnect();
    });

    it("crée un utilisateur avec succès", async () => {
        const user = await prisma.user.create({
            data: {
                age: 25,
                password: "secret123",
            },
        });

        expect(user).toHaveProperty("id");
        expect(user.age).toBe(25);
        expect(user.password).toBe("secret123");
    });

    it("récupère un utilisateur existant", async () => {
        const existing = await prisma.user.findFirst({
            where: { age: 25 },
        });

        expect(existing).not.toBeNull();
        expect(existing?.password).toBe("secret123");
    });

    it("met à jour un utilisateur", async () => {
        const user = await prisma.user.findFirst();
        const updated = await prisma.user.update({
            where: { id: user!.id },
            data: { age: 30 },
        });

        expect(updated.age).toBe(30);
    });

    it("supprime un utilisateur", async () => {
        const user = await prisma.user.findFirst();
        await prisma.user.delete({
            where: { id: user!.id },
        });

        const check = await prisma.user.findUnique({ where: { id: user!.id } });
        expect(check).toBeNull();
    });
});
