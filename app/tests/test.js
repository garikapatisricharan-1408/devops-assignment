const request = require('supertest');
const app = require('../server');

describe('API Endpoints', () => {
  test('GET /health should return UP status', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('UP');
  });

  test('POST /api/users should create user', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'John Doe', email: 'john@example.com' });
    
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
  });

  test('POST /api/users without email should return 400', async () => {
    const res = await request(app)
      .post('/api/users')
      .send({ name: 'John Doe' });
    
    expect(res.status).toBe(400);
  });
});
