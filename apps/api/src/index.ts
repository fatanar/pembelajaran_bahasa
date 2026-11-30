import { createApp } from './app';
import config from './config';
import prisma from './prisma';

const app = createApp();

if (!process.env.VERCEL) {
  const startServer = async () => {
    try {
      const server = app.listen(config.port, () => {
        console.log(`===============================================`);
        console.log(`🌸 Nihongo Learning API Server Started!`);
        console.log(`📡 URL: http://localhost:${config.port}`);
        console.log(`🔧 Mode: ${config.nodeEnv}`);
        console.log(`🛡️  CORS: ${config.frontendUrl}`);
        console.log(`===============================================`);
      });

      const shutdown = async () => {
        console.log('\nShutting down server gracefully...');
        server.close(async () => {
          await prisma.$disconnect();
          console.log('Database connection closed.');
          process.exit(0);
        });
      };

      process.on('SIGINT', shutdown);
      process.on('SIGTERM', shutdown);
    } catch (error) {
      console.error('Failed to start server:', error);
      process.exit(1);
    }
  };

  startServer();
}

export default app;