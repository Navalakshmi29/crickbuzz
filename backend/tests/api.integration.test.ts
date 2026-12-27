import request from 'supertest';
import { beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { matchRepository } from '../src/repositories/match.repository.js';
import { commentaryRepository } from '../src/repositories/commentary.repository.js';
import { userRepository } from '../src/repositories/user.repository.js';
import { predictionRepository } from '../src/repositories/prediction.repository.js';
import { chatRepository } from '../src/repositories/chat.repository.js';
import { cacheService } from '../src/services/cache.service.js';
import { seedInitialMatches } from '../src/simulator/seedMatches.js';

describe('CrickPulse API integration', () => {
  const app = createApp();

  beforeEach(async () => {
    matchRepository.clearMemory();
    commentaryRepository.clearMemory();
    userRepository.clearMemory();
    predictionRepository.clearMemory();
    chatRepository.clearMemory();
    cacheService.clearMemory();
    await seedInitialMatches();
  });

  it('GET /api/health returns ok status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.status).toBe('ok');
    expect(res.body.data.storageMode).toBe('memory');
  });

  it('GET /api/matches lists seeded matches and supports simulation', async () => {
    const listRes = await request(app).get('/api/matches');
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.length).toBeGreaterThanOrEqual(2);

    const liveMatch = listRes.body.data.find((m: { status: string }) => m.status === 'live');
    expect(liveMatch).toBeDefined();

    const simRes = await request(app)
      .post(`/api/matches/${liveMatch.id}/simulate`)
      .send({ count: 2 });
    expect(simRes.status).toBe(200);
    expect(simRes.body.data.events.length).toBe(2);
  });

  it('supports auth -> prediction -> chat -> leaderboard -> AI assistant flow', async () => {
    const registerRes = await request(app).post('/api/auth/register').send({
      username: 'cricket_fan',
      email: 'fan@example.com',
      password: 'Password123!',
      favoriteTeam: 'IND',
    });
    expect(registerRes.status).toBe(201);
    const token = registerRes.body.data.token as string;
    expect(token).toBeTruthy();

    const matchesRes = await request(app).get('/api/matches?status=live');
    const matchId = matchesRes.body.data[0].id as string;

    const predRes = await request(app)
      .post('/api/predictions')
      .set('Authorization', `Bearer ${token}`)
      .send({
        matchId,
        type: 'next_ball',
        selection: '1',
        stakePoints: 50,
      });
    expect(predRes.status).toBe(201);
    expect(predRes.body.data.status).toBe('pending');

    const chatRes = await request(app)
      .post('/api/chat')
      .set('Authorization', `Bearer ${token}`)
      .send({ matchId, message: 'What a thrilling finish!' });
    expect(chatRes.status).toBe(201);
    expect(chatRes.body.data.username).toBe('cricket_fan');

    const lbRes = await request(app).get('/api/leaderboard');
    expect(lbRes.status).toBe(200);
    expect(lbRes.body.data[0].username).toBe('cricket_fan');

    const aiRes = await request(app)
      .post('/api/assistant/ask')
      .send({ matchId, question: 'Explain how DRS LBW works in this match?' });
    expect(aiRes.status).toBe(200);
    expect(aiRes.body.data.answer).toContain('DRS');
  });

  it('returns consistent 404 JSON for unknown routes', async () => {
    const res = await request(app).get('/api/nonexistent-endpoint');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });
});
