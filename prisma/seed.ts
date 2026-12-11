import "dotenv/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { hash } from "bcryptjs";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

const permissions = [
  { name: "user.manage", description: "Controle sobre os usuários" },
  { name: "customer.manage", description: "Controle sobre os clientes" },
];

const groups = [
  {
    name: "Admin",
    description: "Acesso ao sistema e controle de usuários",
    isDefault: false,
    permissions: ["user.manage", "customer.manage"],
  },
  {
    name: "Usuário",
    description: "Controle sobre os clientes",
    isDefault: true,
    permissions: ["customer.manage"],
  },
];

async function main() {
  const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Defina ADMIN_NAME, ADMIN_EMAIL e ADMIN_PASSWORD no .env");
  }

  for (const permission of permissions) {
    await prisma.permission.upsert({
      where: { name: permission.name },
      create: permission,
      update: { description: permission.description },
    });
  }

  for (const group of groups) {
    const connect = group.permissions.map((name) => ({ name }));

    await prisma.permissionGroup.upsert({
      where: { name: group.name },
      create: {
        name: group.name,
        description: group.description,
        isDefault: group.isDefault,
        permissions: { connect },
      },
      update: {
        description: group.description,
        isDefault: group.isDefault,
        permissions: { set: connect },
      },
    });
  }

  const admin = await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    create: {
      name: ADMIN_NAME,
      email: ADMIN_EMAIL,
      password: await hash(ADMIN_PASSWORD, 10),
      group: { connect: { name: "Admin" } },
    },
    update: {},
  });

  console.log(
    `Seed ok: ${permissions.length} permissões, ${groups.length} grupos, admin ${admin.email}`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
