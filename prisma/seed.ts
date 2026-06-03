import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  /*
   * PERMISSIONS
   */

  const permissions = [
    'user.read',
    'user.create',
    'user.update',
    'user.delete',

    'location.create',
    'location.update',
    'location.delete',

    'review.delete',

    'transaction.read',
    'ticket.generate',
  ];

  for (const name of permissions) {
    await prisma.permissions.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }

  /*
   * GET PERMISSIONS
   */

  const allPermissions = await prisma.permissions.findMany();

  /*
   * ROLES
   */

  const adminRole = await prisma.roles.upsert({
    where: {
      name: 'ADMIN',
    },
    update: {
      permissions: {
        set: allPermissions.map((p) => ({
          id: p.id,
        })),
      },
    },
    create: {
      name: 'ADMIN',

      permissions: {
        connect: allPermissions.map((p) => ({
          id: p.id,
        })),
      },
    },
  });

  const userRole = await prisma.roles.upsert({
    where: {
      name: 'USER',
    },
    update: {},
    create: {
      name: 'USER',
    },
  });

  /*
   * ADMIN USER
   */

  const password = await bcrypt.hash('admin123', 10);

  await prisma.users.upsert({
    where: {
      email: 'admin@mail.com',
    },

    update: {},

    create: {
      name: 'Admin',

      email: 'admin@mail.com',

      phone: '-',

      password,

      roleId: adminRole.id,
    },
  });

  console.log('Seed completed');
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
