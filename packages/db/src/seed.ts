import { prisma, Plan, Role } from './client';
import bcrypt from 'bcryptjs';

async function main(): Promise<void> {
  console.log('🌱 Seeding database...');

  // Create seed firm
  const firm = await prisma.firm.upsert({
    where: { slug: 'lexis-demo' },
    update: {},
    create: {
      name: 'LexisAI Demo Firm',
      slug: 'lexis-demo',
      plan: Plan.ENTERPRISE,
      dataRegion: 'us-east-1',
    },
  });

  console.log(`✅ Firm: ${firm.name} (${firm.id})`);

  // Create admin user
  const hashedPassword = await bcrypt.hash('Admin@LexisAI2024!', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@lexis-demo.com' },
    update: {},
    create: {
      firmId: firm.id,
      email: 'admin@lexis-demo.com',
      name: 'Admin User',
      role: Role.ADMIN,
      hashedPassword,
      emailVerified: new Date(),
    },
  });

  console.log(`✅ Admin user: ${admin.email} (${admin.id})`);

  // Create lawyer user
  const lawyerHash = await bcrypt.hash('Lawyer@LexisAI2024!', 12);

  const lawyer = await prisma.user.upsert({
    where: { email: 'lawyer@lexis-demo.com' },
    update: {},
    create: {
      firmId: firm.id,
      email: 'lawyer@lexis-demo.com',
      name: 'Jane Cooper',
      role: Role.LAWYER,
      hashedPassword: lawyerHash,
      emailVerified: new Date(),
    },
  });

  console.log(`✅ Lawyer user: ${lawyer.email} (${lawyer.id})`);

  // Create demo vault
  const vault = await prisma.vault.upsert({
    where: { id: 'vault-demo-001' },
    update: {},
    create: {
      id: 'vault-demo-001',
      firmId: firm.id,
      name: 'Demo Contracts Vault',
      isShared: true,
      ownerId: admin.id,
    },
  });

  console.log(`✅ Demo vault: ${vault.name} (${vault.id})`);

  // Create demo thread
  await prisma.thread.upsert({
    where: { id: 'thread-demo-001' },
    update: {},
    create: {
      id: 'thread-demo-001',
      userId: lawyer.id,
      firmId: firm.id,
      title: 'NDA Analysis - Acme Corp',
      model: 'gpt-4o',
      knowledgeSource: vault.id,
    },
  });

  console.log('✅ Demo thread created');

  // Create demo workflow
  await prisma.workflow.upsert({
    where: { id: 'workflow-demo-001' },
    update: {},
    create: {
      id: 'workflow-demo-001',
      firmId: firm.id,
      name: 'Contract Review Pipeline',
      description: 'Automated NDA and contract review with clause extraction',
      steps: [
        { id: 'step-1', type: 'upload', name: 'Upload Document' },
        { id: 'step-2', type: 'extract', name: 'Extract Key Clauses' },
        { id: 'step-3', type: 'analyze', name: 'Risk Analysis' },
        { id: 'step-4', type: 'report', name: 'Generate Report' },
      ],
      isPublic: false,
    },
  });

  console.log('✅ Demo workflow created');

  console.log('\n🎉 Seed complete!');
  console.log('──────────────────────────────');
  console.log('Credentials:');
  console.log('  Admin:  admin@lexis-demo.com / Admin@LexisAI2024!');
  console.log('  Lawyer: lawyer@lexis-demo.com / Lawyer@LexisAI2024!');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(() => {
    void prisma.$disconnect();
  });
