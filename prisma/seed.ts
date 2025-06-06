import { Prisma, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const userData: Prisma.UserCreateInput[] = [
  {
    email: "alice@prisma.io",
    password: "$2b$10$eImiTMZG4oQhW0zj8a5O1u3Z1Y5f7F6k9d5Z5l5Z5l5Z5l5Z5l5Z5",
  },
  {
    email: "bob@prisma.io",
    password: "$2b$10$eImiTMZG4oQhW0zj8a5O1u3Z1Y5f7F6k9d5Z5l5Z5l5Z5l5Z5l5Z5",
  },
  {
    email: "pemerinta@gmail.com",
    password: "$2b$10$eImiTMZG4oQhW0zj8a5O1u3Z1Y5f7F6k9d5Z5l5Z5l5Z5l5Z5l5Z5",
    role: "pemerintah",
  },
  {
    email: "auditor@gmail.com",
    password: "$2b$10$eImiTMZG4oQhW0zj8a5O1u3Z1Y5f7F6k9d5Z5l5Z5l5Z5l5Z5l5Z5",
    role: "auditor",
  },
];

async function main() {
  console.log(`Start seeding ...`);
  for (const u of userData) {
    const user = await prisma.user.create({
      data: u,
    });
    console.log(`Created user with id: ${user.id}`);
  }
  console.log(`Seeding finished.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
