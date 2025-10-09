import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

describe("Prisma - User model", () => {
    beforeAll(async () => {
        await prisma.$connect();
        await prisma.user.deleteMany(); 
    });

    afterAll(async () => {
        await prisma.user.deleteMany();
        await prisma.$disconnect();
    });

    it("crée un utilisateur", async () => {
        const user = await prisma.user.create({
            data: {
                age: 25,
                password: "test123",
            },
        });

        expect(user).toHaveProperty("id");
        expect(user.age).toBe(25);
        expect(user.password).toBe("test123");
    });

    it("lit un utilisateur existant", async () => {
        const existing = await prisma.user.findFirst();
        expect(existing).not.toBeNull();
        expect(existing?.age).toBe(25);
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
        const deleted = await prisma.user.delete({
            where: { id: user!.id },
        });

        const check = await prisma.user.findUnique({
            where: { id: deleted.id },
        });

        expect(check).toBeNull();
    });
});
