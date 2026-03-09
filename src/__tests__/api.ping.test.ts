import request from 'supertest';
import { createApp } from '../app';

describe('GET /api/ping', () => {
  const app = createApp();

  it('responds with status 200', async () => {
    const res = await request(app).get('/api/ping');
    expect(res.status).toBe(200);
  });

  it('responds with JSON containing ok: true', async () => {
    const res = await request(app).get('/api/ping');
    expect(res.body).toHaveProperty('ok', true);
  });

  it('responds with a valid ISO 8601 timestamp', async () => {
    const res = await request(app).get('/api/ping');
    expect(res.body).toHaveProperty('timestamp');
    const ts = res.body.timestamp;
    expect(typeof ts).toBe('string');
    const date = new Date(ts);
    expect(date.toISOString()).toBe(ts);
  });
});
