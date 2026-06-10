/**
 * Карта файла:
 * - dev — локальный API-сервер для разработки (проксируется через Vite)
 */

import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { handleSendOrder } from '../api/lib/handler';

const app = express();
const PORT = Number(process.env.API_PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '32kb' }));

app.post('/api/send-order', async (req, res) => {
  try {
    const result = await handleSendOrder(req.body);
    res.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Ошибка отправки';
    res.status(500).json({ error: message });
  }
});

app.listen(PORT, () => {
  console.log(`API server: http://localhost:${PORT}`);
});
