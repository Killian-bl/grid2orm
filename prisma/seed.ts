import { PrismaClient } from '../generated/prisma';

const prisma = new PrismaClient();

async function main() {
  await prisma.user.createMany({
    data: [
      { age: 25, password: 'password123' },
      { age: 30, password: 'password456' },
    ],
  });

  console.log('Seeded 2 users');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
