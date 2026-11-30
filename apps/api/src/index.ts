import { createApp } from './app';
import config from './config';
import prisma from './prisma';

const app = createApp();

if (!process.env.VERCEL) {
  const startServer = async () => {
    try {
      const server = app.listen(config.port, () => {
        console.log(`Server running on http://localhost:${config.port}`);
      });

      const shutdown = async () => {
        server.close(async () => {
          await prisma.$disconnect();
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