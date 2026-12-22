const request = require('supertest');
const app = require('./server');
describe('health endpoint', () => {
  test('responds with health status even when DB is unavailable', async () => {
    const response = await request(app).get('/health');
    expect([200, 503]).toContain(response.status);
    expect(response.body).toHaveProperty('status');
  });
});
