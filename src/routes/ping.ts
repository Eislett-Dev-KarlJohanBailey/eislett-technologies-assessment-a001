import { Router } from 'express';

export const pingRouter = Router();

/**
 * TODO (intern): Implement GET /api/ping
 *
 * The endpoint must respond with JSON:
 * {
 *   "ok": true,
 *   "timestamp": "<ISO 8601 date string>"
 * }
 * and status code 200.
 */
pingRouter.get('/ping', (_req, res) => {
  // Replace this with your implementation.
  res.status(501).json({ error: 'Not implemented' });
});
