/**
 * Карта файла:
 * - handleSendOrder — общий обработчик POST /api/send-order
 */

import { sendOrderToTelegram } from './telegram';

interface OrderBody {
  message?: string;
  channel?: string;
  clientName?: string;
  clientPhone?: string;
}

/** Обрабатывает запрос на отправку заявки в Telegram */
export async function handleSendOrder(body: OrderBody): Promise<{ success: true }> {
  if (!body.message?.trim()) {
    throw new Error('Поле message обязательно');
  }

  await sendOrderToTelegram({
    message: body.message.trim(),
    channel: body.channel,
    clientName: body.clientName,
    clientPhone: body.clientPhone,
  });

  return { success: true };
}
