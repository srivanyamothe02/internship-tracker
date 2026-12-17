import express from 'express';
import applications from './routes/applications.js';
import { notFound, errorHandler } from './middleware/errors.js';

export function createApp() {
  const app = express();
  app.use(express.json({ limit: '10kb' }));
  app.use('/api/applications', applications);
  app.use(notFound);
  app.use(errorHandler);
  return app;
}
