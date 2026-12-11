import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { healthController } from '@/character/controllers/health.js';
import { characterRouter } from '@/character/routes.js';

const app = express();
const port = Number(process.env.PORT ?? 3001);

app.use(cors());
app.use(express.json());

app.get('/api/health', healthController.get);
app.use('/api/character', characterRouter);

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
