/**
 * Карта файла:
 * - send-order — Vercel serverless endpoint для отправки заявок в Telegram
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';
import { handleSendOrder } from '../server/handler';

/** Serverless-обработчик POST /api/send-order */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const result = await handleSendOrder(req.body);
    return res.status(200).json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Ошибка отправки';
    return res.status(500).json({ error: message });
  }
}
