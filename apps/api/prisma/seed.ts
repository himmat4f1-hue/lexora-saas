import { PrismaClient } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // Create roles
  const adminRole = await prisma.role.upsert({
    where: { name: 'Admin' },
    update: {},
    create: { name: 'Admin' }
  });

  const userRole = await prisma.role.upsert({
    where: { name: 'User' },
    update: {},
    create: { name: 'User' }
  });

  // Create users
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@lexora.com' },
    update: {},
    create: {
      email: 'admin@lexora.com',
      firstName: 'Admin',
      lastName: 'User',
      password: await hash('Admin@123456', 10),
      emailVerified: true,
      roles: {
        create: {
          roleId: adminRole.id
        }
      }
    }
  });

  const regularUser = await prisma.user.upsert({
    where: { email: 'user@lexora.com' },
    update: {},
    create: {
      email: 'user@lexora.com',
      firstName: 'Test',
      lastName: 'User',
      password: await hash('User@123456', 10),
      emailVerified: true,
      roles: {
        create: {
          roleId: userRole.id
        }
      },
      wallet: {
        create: {
          balance: 1000,
          totalCredit: 1000,
          totalDebit: 0
        }
      }
    }
  });

  // Create plans
  const freePlan = await prisma.plan.upsert({
    where: { name: 'Free' },
    update: {},
    create: {
      name: 'Free',
      monthlyPrice: 0,
      monthlyCredits: 100,
      storageLimit: 1000
    }
  });

  const proPlan = await prisma.plan.upsert({
    where: { name: 'Pro' },
    update: {},
    create: {
      name: 'Pro',
      monthlyPrice: 499,
      monthlyCredits: 1000,
      storageLimit: 5000
    }
  });

  const enterprisePlan = await prisma.plan.upsert({
    where: { name: 'Enterprise' },
    update: {},
    create: {
      name: 'Enterprise',
      monthlyPrice: 1999,
      monthlyCredits: 10000,
      storageLimit: 50000
    }
  });

  // Create services
  const services = [
    { name: 'PDF Split', category: 'pdf', isPremium: false, basePrice: 0, creditsRequired: 10 },
    { name: 'PDF Merge', category: 'pdf', isPremium: false, basePrice: 0, creditsRequired: 10 },
    { name: 'PDF Compress', category: 'pdf', isPremium: false, basePrice: 0, creditsRequired: 5 },
    { name: 'Image Resize', category: 'image', isPremium: false, basePrice: 0, creditsRequired: 5 },
    { name: 'Image Compress', category: 'image', isPremium: false, basePrice: 0, creditsRequired: 5 },
    { name: 'OCR', category: 'ai', isPremium: true, basePrice: 99, creditsRequired: 50 },
    { name: 'Translation', category: 'ai', isPremium: true, basePrice: 149, creditsRequired: 75 },
    { name: 'Data Extraction', category: 'ai', isPremium: true, basePrice: 199, creditsRequired: 100 },
    { name: 'EMI Calculator', category: 'utility', isPremium: false, basePrice: 0, creditsRequired: 1 },
    { name: 'Age Calculator', category: 'utility', isPremium: false, basePrice: 0, creditsRequired: 1 }
  ];

  for (const service of services) {
    await prisma.service.upsert({
      where: { name: service.name },
      update: {},
      create: service
    });
  }

  // Create subscription for regular user
  await prisma.subscription.create({
    data: {
      userId: regularUser.id,
      planId: freePlan.id,
      status: 'active',
      billingCycle: 'monthly'
    }
  });

  console.log('Seed completed successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
