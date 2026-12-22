import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { AppModule } from '../src/app.module';

describe('AppModule', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api/v1');
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('GET /api/v1/info returns app metadata', async () => {
    const response = await request(app.getHttpServer()).get('/api/v1/info');

    expect(response.status).toBe(200);
    expect(typeof response.body.name).toBe('string');
    expect(response.body.name.length).toBeGreaterThan(0);
    expect(typeof response.body.description).toBe('string');
    expect(Number.isNaN(Date.parse(response.body.time))).toBe(false);
  });

  it('GET /api/v1/health returns ok', async () => {
    const response = await request(app.getHttpServer()).get('/api/v1/health');

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
});
