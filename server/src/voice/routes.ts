import { Router } from 'express';
import { voiceController } from '@/voice/controllers/voice.js';

export const voiceRouter = Router();

voiceRouter.post('/speak', voiceController.speak);
