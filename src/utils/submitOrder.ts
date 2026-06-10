/**
 * Карта файла:
 * - submitOrderToTelegram — отправка заявки на серверный API
 */

import type { ContactChannel } from '../types';

const channelLabels: Record<ContactChannel, string> = {
  whatsapp: 'WhatsApp',
  telegram: 'Telegram',
  phone: 'Звонок',
};

interface SubmitOrderParams {
  message: string;
  channel: ContactChannel;
  clientName?: string;
  clientPhone?: string;
}

/** Отправляет заявку в Telegram-группу через backend API */
export async function submitOrderToTelegram({
  message,
  channel,
  clientName,
  clientPhone,
}: SubmitOrderParams): Promise<void> {
  const response = await fetch('/api/send-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      channel: channelLabels[channel],
      clientName,
      clientPhone,
    }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({})) as { error?: string };
    throw new Error(data.error ?? 'Не удалось отправить заявку');
  }
}
