import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { healthController } from '@/character/controllers/health.js';
import { characterRouter } from '@/character/routes.js';
import { voiceRouter } from '@/voice/routes.js';

dotenv.config({
  path: join(dirname(fileURLToPath(import.meta.url)), '..', '.env'),
});

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json());

app.get('/api/health', healthController.get);
app.use('/api/character', characterRouter);
app.use('/api/voice', voiceRouter);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
