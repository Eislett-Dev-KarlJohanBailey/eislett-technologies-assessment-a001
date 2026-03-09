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

  it('uses the current time for timestamp (not a hardcoded value)', async () => {
    const before = Date.now();
    const res = await request(app).get('/api/ping');
    const after = Date.now();
    const ts = new Date(res.body.timestamp).getTime();
    expect(ts).toBeGreaterThanOrEqual(before - 1000);
    expect(ts).toBeLessThanOrEqual(after + 1000);
  });

  it('allows all origins (CORS Access-Control-Allow-Origin: *)', async () => {
    const res = await request(app).get('/api/ping');
    expect(res.headers['access-control-allow-origin']).toBe('*');
  });
});
