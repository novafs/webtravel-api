import { PrismaClient } from '@prisma/client';
import { Prisma } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

import { Pool } from 'pg';
import bcrypt from 'bcrypt';
import 'dotenv/config';

const connectionString = `${process.env.DATABASE_URL}`;
const pool = new Pool({ connectionString });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

function randomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function randomInt(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateTransactionCode(index: number) {
  return `TRX-${String(index).padStart(5, '0')}`;
}

function generateTicketCode(index: number) {
  return `TKT-${String(index).padStart(6, '0')}`;
}

const permissions = [
  'user.read',
  'user.create',
  'user.update',
  'user.delete',

  'role.read',
  'role.create',
  'role.update',
  'role.delete',

  'permission.read',

  'category.read',
  'category.create',
  'category.update',
  'category.delete',

  'region.read',
  'region.create',
  'region.update',
  'region.delete',

  'location.read',
  'location.create',
  'location.update',
  'location.delete',

  'ticket-category.read',
  'ticket-category.create',
  'ticket-category.update',
  'ticket-category.delete',

  'transaction.read',
  'transaction.create',
  'transaction.update',
  'transaction.delete',

  'ticket.read',
  'ticket.create',

  'review.read',
  'review.create',
  'review.update',
  'review.delete',
];

async function seedPermissions() {
  for (const permission of permissions) {
    await prisma.permissions.upsert({
      where: {
        name: permission,
      },

      update: {},

      create: {
        name: permission,
      },
    });
  }
}

async function seedRoles() {
  const allPermissions = await prisma.permissions.findMany();

  const readPermissions = allPermissions.filter((p) =>
    p.name.endsWith('.read'),
  );

  await prisma.roles.upsert({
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

  await prisma.roles.upsert({
    where: {
      name: 'USER',
    },

    update: {},

    create: {
      name: 'USER',

      permissions: {
        connect: allPermissions
          .filter((p) =>
            [
              'location.read',
              'ticket-category.read',

              'transaction.read',
              'transaction.create',

              'ticket.read',

              'review.read',
              'review.create',
              'review.update',
            ].includes(p.name),
          )
          .map((p) => ({
            id: p.id,
          })),
      },
    },
  });

  await prisma.roles.upsert({
    where: {
      name: 'DEMO',
    },

    update: {},

    create: {
      name: 'DEMO',

      permissions: {
        connect: readPermissions.map((p) => ({
          id: p.id,
        })),
      },
    },
  });
}

async function seedUsers() {
  const password = await bcrypt.hash('password123', 10);

  const adminRole = await prisma.roles.findUniqueOrThrow({
    where: {
      name: 'ADMIN',
    },
  });

  const userRole = await prisma.roles.findUniqueOrThrow({
    where: {
      name: 'USER',
    },
  });

  const demoRole = await prisma.roles.findUniqueOrThrow({
    where: {
      name: 'DEMO',
    },
  });

  const users = [
    {
      roleId: adminRole.id,
      name: 'Administrator',
      email: 'admin@mail.com',
      phone: '081111111111',
    },

    {
      roleId: demoRole.id,
      name: 'Demo User',
      email: 'demo@mail.com',
      phone: '082222222222',
    },

    ...Array.from({ length: 8 }, (_, i) => ({
      roleId: userRole.id,
      name: `User ${i + 1}`,
      email: `user${i + 1}@mail.com`,
      phone: `08300000000${i + 1}`,
    })),
  ];

  for (const user of users) {
    await prisma.users.upsert({
      where: {
        email: user.email,
      },

      update: {},

      create: {
        ...user,
        password,
      },
    });
  }
}

async function seedCategories() {
  const categories = [
    {
      name: 'Wisata Alam',
    },

    {
      name: 'Pantai',
    },

    {
      name: 'Taman Hiburan',
    },

    {
      name: 'Museum',
    },

    {
      name: 'Budaya',
    },
  ];

  for (const category of categories) {
    await prisma.categories.upsert({
      where: {
        name: category.name,
      },

      update: {
        imageUrl: `https://picsum.photos/seed/${encodeURIComponent(
          category.name,
        )}/800/600`,
      },

      create: {
        name: category.name,

        imageUrl: `https://picsum.photos/seed/${encodeURIComponent(
          category.name,
        )}/800/600`,
      },
    });
  }
}

async function seedRegions() {
  const regions = ['Malang', 'Batu', 'Pasuruan', 'Banyuwangi', 'Surabaya'];

  for (const region of regions) {
    await prisma.regions.upsert({
      where: {
        name: region,
      },

      update: {},

      create: {
        name: region,
      },
    });
  }
}

async function seedLocations() {
  const categories = await prisma.categories.findMany();

  const regions = await prisma.regions.findMany();

  const categoryMap = Object.fromEntries(categories.map((c) => [c.name, c.id]));

  const regionMap = Object.fromEntries(regions.map((r) => [r.name, r.id]));

  const locations = [
    {
      title: 'Gunung Bromo',

      categoryId: categoryMap['Wisata Alam'],

      regionId: regionMap['Pasuruan'],

      address: 'Ngadisari, Sukapura',

      officeHours: '24 Jam',

      phone: '0341567890',

      latitude: -7.9425,

      longitude: 112.953,
    },
    {
      title: 'Taman Safari Prigen',

      categoryId: categoryMap['Taman Hiburan'],

      regionId: regionMap['Pasuruan'],

      address: 'Prigen, Pasuruan',

      officeHours: '08:00-17:00',

      phone: '0343674000',

      latitude: -7.7175,

      longitude: 112.6319,
    },
    {
      title: 'Jatim Park 1',

      categoryId: categoryMap['Taman Hiburan'],

      regionId: regionMap['Batu'],

      address: 'Batu',

      officeHours: '08:30-16:30',

      phone: '0341597111',
    },
    {
      title: 'Jatim Park 1',

      categoryId: categoryMap['Taman Hiburan'],

      regionId: regionMap['Batu'],

      address: 'Batu',

      officeHours: '08:30-16:30',

      phone: '0341597111',
    },
    {
      title: 'Museum Angkut',

      categoryId: categoryMap['Museum'],

      regionId: regionMap['Batu'],

      address: 'Batu',

      officeHours: '12:00-20:00',

      phone: '0341597000',
    },
    {
      title: 'Coban Rondo',

      categoryId: categoryMap['Wisata Alam'],

      regionId: regionMap['Malang'],

      address: 'Pujon',

      officeHours: '08:00-17:00',
    },
    {
      title: 'Selecta',

      categoryId: categoryMap['Taman Hiburan'],

      regionId: regionMap['Batu'],

      address: 'Batu',

      officeHours: '06:00-18:00',
    },
    {
      title: 'Kawah Ijen',

      categoryId: categoryMap['Wisata Alam'],

      regionId: regionMap['Banyuwangi'],

      address: 'Licin',

      officeHours: '24 Jam',
    },
    {
      title: 'Pantai Balekambang',

      categoryId: categoryMap['Pantai'],

      regionId: regionMap['Malang'],

      address: 'Malang Selatan',

      officeHours: '24 Jam',
    },
    {
      title: 'House of Sampoerna',

      categoryId: categoryMap['Museum'],

      regionId: regionMap['Surabaya'],

      address: 'Surabaya',

      officeHours: '09:00-18:00',
    },
  ];
  for (const location of locations) {
    await prisma.locations.upsert({
      where: {
        title: location.title,
      },

      update: {
        imageUrl: `https://picsum.photos/seed/${encodeURIComponent(
          location.title,
        )}/1200/800`,
      },

      create: {
        ...location,

        imageUrl: `https://picsum.photos/seed/${encodeURIComponent(
          location.title,
        )}/1200/800`,
      },
    });
  }
}

async function seedTicketCategories() {
  const locations = await prisma.locations.findMany();
  for (const location of locations) {
    const categories: { name: string; price: number }[] = [];
    if (location.title === 'Gunung Bromo') {
      categories.push(
        {
          name: 'Regular',

          price: 35000,
        },

        {
          name: 'Sunrise Package',

          price: 150000,
        },

        {
          name: 'VIP Jeep',

          price: 500000,
        },
      );
    } else if (location.title === 'Museum Angkut') {
      categories.push(
        {
          name: 'Weekday',

          price: 100000,
        },

        {
          name: 'Weekend',

          price: 120000,
        },
      );
    } else if (location.title === 'Taman Safari Prigen') {
      categories.push(
        {
          name: 'Regular',

          price: 180000,
        },

        {
          name: 'Premium',

          price: 300000,
        },
      );
    } else {
      categories.push(
        {
          name: 'Regular',

          price: 50000,
        },

        {
          name: 'VIP',

          price: 100000,
        },
      );
    }
    for (const category of categories) {
      await prisma.ticketCategories.upsert({
        where: {
          locationId_name: {
            locationId: location.id,

            name: category.name,
          },
        },

        update: {
          price: new Prisma.Decimal(category.price),
        },

        create: {
          locationId: location.id,

          name: category.name,

          price: new Prisma.Decimal(category.price),
        },
      });
    }
  }
}

async function seedTransactions() {
  const users = await prisma.users.findMany({
    where: {
      role: {
        name: 'USER',
      },
    },
  });

  const ticketCategories = await prisma.ticketCategories.findMany();
  for (let i = 1; i <= 30; i++) {
    const user = randomItem(users);

    const category = randomItem(ticketCategories);

    const quantity = randomInt(1, 5);

    const price = Number(category.price);

    const subtotal = price * quantity;

    const tax = subtotal * 0.11;

    const total = subtotal + tax;

    let paymentStatus: 'SUCCESS' | 'PENDING' | 'FAILED' | 'CANCELLED';

    if (i <= 18) paymentStatus = 'SUCCESS';
    else if (i <= 24) paymentStatus = 'PENDING';
    else if (i <= 27) paymentStatus = 'FAILED';
    else paymentStatus = 'CANCELLED';

    const createdAt = new Date(
      Date.now() - randomInt(1, 30) * 24 * 60 * 60 * 1000,
    );

    const paidAt =
      paymentStatus === 'SUCCESS'
        ? new Date(createdAt.getTime() + randomInt(5, 30) * 60000)
        : null;

    await prisma.transactions.create({
      data: {
        userId: user.id,

        ticketCategoryId: category.id,

        code: generateTransactionCode(i),

        externalId: `EXT-${i}`,

        validationToken: crypto.randomUUID(),

        checkoutLink: `https://checkout.example.com/${i}`,

        paymentMethod: randomItem(['BCA VA', 'BNI VA', 'QRIS']),

        paymentStatus,

        quantity,

        tax: new Prisma.Decimal(tax),

        total: new Prisma.Decimal(total),

        expiredAt: new Date(createdAt.getTime() + 30 * 60000),

        paidAt,

        createdAt,
      },
    });
  }
}

async function seedTickets() {
  const transactions = await prisma.transactions.findMany({
    where: {
      paymentStatus: 'SUCCESS',
    },
  });

  let counter = 1;

  for (const transaction of transactions) {
    for (let i = 0; i < transaction.quantity; i++) {
      await prisma.tickets.create({
        data: {
          ticketCode: generateTicketCode(counter),

          transactionId: transaction.id,

          ticketCategoryId: transaction.ticketCategoryId,
        },
      });

      counter++;
    }
  }
}

async function seedReviews() {
  const successTransactions = await prisma.transactions.findMany({
    where: {
      paymentStatus: 'SUCCESS',
    },

    include: {
      ticketCategory: {
        include: {
          location: true,
        },
      },
    },
  });

  const reviewTargets = successTransactions.slice(0, 12);

  for (const transaction of reviewTargets) {
    const cleanlinessRate = randomInt(4, 5);

    const accuracyRate = randomInt(4, 5);

    const checkInRate = randomInt(4, 5);

    const communicationRate = randomInt(4, 5);

    const locationRate = randomInt(4, 5);

    const economyRate = randomInt(4, 5);

    const comments = [
      'Tempat wisata sangat menarik',
      'Pelayanan sangat baik',
      'Lokasi bersih dan nyaman',
      'Pengalaman yang menyenangkan',
      'Akan berkunjung kembali',
    ];

    await prisma.reviews.create({
      data: {
        comment: randomItem(comments),

        cleanlinessRate,
        accuracyRate,
        checkInRate,
        communicationRate,
        locationRate,
        economyRate,

        userId: transaction.userId,

        locationId: transaction.ticketCategory.location.id,

        transactionId: transaction.id,
      },
    });
  }
}

async function main() {
  await seedPermissions();

  await seedRoles();

  await seedUsers();

  await seedCategories();

  await seedRegions();

  await seedLocations();

  await seedTicketCategories();

  await seedTransactions();

  await seedTickets();

  await seedReviews();
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);

    await prisma.$disconnect();

    process.exit(1);
  });
