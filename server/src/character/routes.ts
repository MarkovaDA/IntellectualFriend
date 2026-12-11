import { Router } from 'express';
import { characterController } from '@/character/controllers/character.js';

export const characterRouter = Router();

characterRouter.get('/:id', characterController.getById);
