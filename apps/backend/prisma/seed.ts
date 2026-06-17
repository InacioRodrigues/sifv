import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import * as bcrypt from 'bcrypt';

console.log('DATABASE_URL:', process.env.DATABASE_URL);

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

const adapter = new PrismaPg(pool);

const prisma = new PrismaClient({
  adapter,
  log: ['query', 'info', 'warn', 'error'],
});

async function main() {
  console.log('Starting seed...');

  const adminPassword = await bcrypt.hash('123456789', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'sifv@gmail.com' },
    update: {},
    create: {
      email: 'inaciorodrigues@gmail.com',
      name: 'Inacio Rodrigues',
      password: adminPassword,
      role: 'ADMIN',
      isActive: true,
    },
  });

  console.log('Admin created:', admin);
}

main()
  .then(async () => {
    console.log('Seed completed successfully');
    await prisma.$disconnect();
    await pool.end();
  })
  .catch(async (e) => {
    console.error('Seed failed:', e);
    await prisma.$disconnect();
    await pool.end();
    process.exit(1);
  });
