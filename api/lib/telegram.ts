/**
 * Карта файла:
 * - sendOrderToTelegram — отправка заявки в Telegram-группу через Bot API
 */

export interface TelegramOrderPayload {
  message: string;
  channel?: string;
  clientName?: string;
  clientPhone?: string;
}

/** Возвращает конфиг Telegram из переменных окружения */
function getTelegramConfig() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const topicId = process.env.TELEGRAM_TOPIC_ID;

  if (!token || !chatId) {
    throw new Error('TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID должны быть заданы в .env');
  }

  return {
    token,
    chatId,
    topicId: topicId ? Number(topicId) : undefined,
  };
}

/** Форматирует текст заявки для Telegram */
function formatOrderText(payload: TelegramOrderPayload): string {
  const lines = ['🆕 Новая заявка с сайта Fabula Tex', '', payload.message];

  if (payload.channel) {
    lines.push('', `📲 Предпочитаемый способ связи: ${payload.channel}`);
  }

  if (payload.clientName?.trim() || payload.clientPhone?.trim()) {
    lines.push('', '👤 Контакт клиента:');
    if (payload.clientName?.trim()) lines.push(`Имя: ${payload.clientName.trim()}`);
    if (payload.clientPhone?.trim()) lines.push(`Телефон: ${payload.clientPhone.trim()}`);
  }

  return lines.join('\n');
}

/** Отправляет заявку в Telegram-группу (ветка форума — опционально) */
export async function sendOrderToTelegram(payload: TelegramOrderPayload): Promise<void> {
  const { token, chatId, topicId } = getTelegramConfig();
  const text = formatOrderText(payload);

  const body: Record<string, unknown> = {
    chat_id: chatId,
    text,
    disable_web_page_preview: true,
  };

  if (topicId) {
    body.message_thread_id = topicId;
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await response.json() as { ok: boolean; description?: string };

  if (!response.ok || !data.ok) {
    throw new Error(data.description ?? `Telegram API error: ${response.status}`);
  }
}
