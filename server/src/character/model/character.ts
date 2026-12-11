import type { Request, Response } from 'express';
import type { CharacterInfo } from '@/character/model/info.js';

export interface CharacterParams {
  id: string;
}

export interface CharacterErrorResponse {
  error: string;
}

export type CharacterResponse = CharacterInfo | CharacterErrorResponse;

export interface CharacterController {
  getById(
    req: Request<CharacterParams, CharacterResponse>,
    res: Response<CharacterResponse>,
  ): void;
}
