import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();
const prisma = new PrismaClient();

async function main() {
  const adminPhones = (process.env.ADMIN_PHONES ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  for (const phone of adminPhones) {
    await prisma.user.upsert({
      where: { phone },
      update: { role: 'ADMIN' },
      create: { phone, role: 'ADMIN', name: 'Admin' },
    });
    // eslint-disable-next-line no-console
    console.log(`Seeded admin: ${phone}`);
  }

  if (adminPhones.length === 0) {
    // eslint-disable-next-line no-console
    console.log('No ADMIN_PHONES set — nothing to seed. Add one to .env and re-run.');
  }
}

main()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
