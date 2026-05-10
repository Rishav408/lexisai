import { createApp } from './app';

const PORT = Number(process.env.PORT ?? 4000);

async function main(): Promise<void> {
  const app = createApp();

  app.listen(PORT, () => {
    console.log(`🚀 LexisAI API running on http://localhost:${PORT}`);
    console.log(`   Environment: ${process.env.NODE_ENV ?? 'development'}`);
  });
}

main().catch((err) => {
  console.error('❌ Failed to start server:', err);
  process.exit(1);
});
