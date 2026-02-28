const request = require('supertest');

// Mock mongoose models before requiring the app
jest.mock('../models/Room', () => {
  const mockRoom = jest.fn().mockImplementation((data) => ({
    ...data,
    save: jest.fn().mockResolvedValue(true),
    _id: 'mock-id',
  }));
  mockRoom.find = jest.fn().mockReturnValue({
    sort: jest.fn().mockResolvedValue([{ _id: '1', name: 'General' }]),
  });
  return mockRoom;
});

jest.mock('../models/Message', () => {
  const mockMessage = jest.fn().mockImplementation((data) => ({
    ...data,
    save: jest.fn().mockResolvedValue(true),
    _id: 'mock-id',
  }));
  mockMessage.find = jest.fn().mockReturnValue({
    sort: jest.fn().mockReturnValue({
      limit: jest.fn().mockResolvedValue([{ _id: '1', username: 'Alice', room: 'General', content: 'Hello' }]),
    }),
  });
  return mockMessage;
});

jest.mock('mongoose', () => ({
  connect: jest.fn().mockResolvedValue(true),
  Schema: jest.fn().mockImplementation(() => ({})),
  model: jest.fn(),
}));

let app, server;

beforeAll(() => {
  ({ app, server } = require('../index'));
});

afterAll((done) => {
  server.close(done);
});

describe('Rooms API', () => {
  test('GET /api/rooms returns rooms array', async () => {
    const res = await request(app).get('/api/rooms');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0].name).toBe('General');
  });

  test('POST /api/rooms creates a room', async () => {
    const res = await request(app)
      .post('/api/rooms')
      .send({ name: 'TestRoom' });
    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe('TestRoom');
  });
});

describe('Messages API', () => {
  test('GET /api/messages/:room returns messages', async () => {
    const res = await request(app).get('/api/messages/General');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0].username).toBe('Alice');
  });

  test('POST /api/messages creates a message', async () => {
    const res = await request(app)
      .post('/api/messages')
      .send({ username: 'Alice', room: 'General', content: 'Hello' });
    expect(res.statusCode).toBe(201);
    expect(res.body.username).toBe('Alice');
    expect(res.body.content).toBe('Hello');
  });
});
