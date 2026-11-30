import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import config from './config';
import apiRouter from './routers';
import { errorHandler } from './lib/errorHandler';

export const createApp = (): Application => {
  const app = express();

  const allowedOrigin = (process.env.FRONTEND_URL || 'http://localhost:3000')
    .trim()
    .replace(/\/$/, '');

  const corsOptions: cors.CorsOptions = {
    origin: allowedOrigin,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  };

  // Middleware
  app.use(cors(corsOptions));
  app.options('*', cors(corsOptions));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Health check route
  app.get('/health', (req: Request, res: Response) => {
    res.json({
      status: 'ok',
      service: 'Nihongo Learning API',
      timestamp: new Date().toISOString(),
    });
  });

  // API Routes
  app.use('/api', apiRouter);

  // Global Error Handler
  app.use(errorHandler);

  return app;
};

export default createApp;