const request = require('supertest');
const app = require('../../src/app');
const { init, pool } = require('../../src/db');

beforeAll(async () => {
  await init();
});

afterAll(async () => {
  await pool.end();
});

describe('API', () => {
  test('POST /api/office-requests создаёт заявку', async () => {
    const res = await request(app)
      .post('/api/office-requests')
      .send({ title: 'Принтер', priority: 'high' });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('Принтер');
  });

  test('GET /api/office-requests возвращает список', async () => {
    const res = await request(app).get('/api/office-requests');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('GET /metrics отдаёт метрики', async () => {
    const res = await request(app).get('/metrics');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('office_requests_total');
  });
});