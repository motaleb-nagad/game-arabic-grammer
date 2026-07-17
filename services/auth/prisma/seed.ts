import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();
const prisma = new PrismaClient();

async function main() {
  const adminPhones = (process.env.ADMIN_PHONES ?? '').split(',').map((s) => s.trim()).filter(Boolean);
  for (const phone of adminPhones) {
    await prisma.user.upsert({
      where: { phone },
      update: { role: 'ADMIN' },
      create: { phone, role: 'ADMIN', name: 'Admin' },
    });
    console.log(`Seeded admin: ${phone}`);
  }
  if (adminPhones.length === 0) console.log('No ADMIN_PHONES set — nothing to seed.');
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
