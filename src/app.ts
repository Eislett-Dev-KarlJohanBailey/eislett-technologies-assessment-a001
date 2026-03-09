import express, { Express } from 'express';
import { pingRouter } from './routes/ping';

export function createApp(): Express {
  const app = express();
  app.use(express.json());

  // TODO (intern): enable CORS so that Access-Control-Allow-Origin is * (allow all origins)
  // Install and use the 'cors' package.

  // TODO (intern): mount the ping router at /api so GET /api/ping is available
  app.use('/api', pingRouter);

  return app;
}
