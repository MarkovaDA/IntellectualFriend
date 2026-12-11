import type { Request, Response } from 'express';

export interface HealthResponse {
  status: 'ok';
}

export interface HealthController {
  get(
    req: Request<Record<string, never>, HealthResponse>,
    res: Response<HealthResponse>,
  ): void;
}
