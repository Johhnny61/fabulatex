/**
 * Карта файла:
 * - getTelegramConfig — конфиг из env
 * - formatOrderText — форматирование сообщения
 * - sendOrderToTelegram — отправка текста и вложений в Telegram
 * - handleSendOrder — обработка тела запроса
 * - handler — Vercel serverless endpoint POST /api/send-order
 */

import type { VercelRequest, VercelResponse } from '@vercel/node';

interface FileAttachment {
  name: string;
  type: string;
  data: string;
}

interface OrderBody {
  message?: string;
  channel?: string;
  clientName?: string;
  clientPhone?: string;
  files?: FileAttachment[];
}

interface TelegramOrderPayload {
  message: string;
  channel?: string;
  clientName?: string;
  clientPhone?: string;
  files?: FileAttachment[];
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
    lines.push('', `📲 Способ связи: ${payload.channel}`);
  }

  if (payload.clientName?.trim() || payload.clientPhone?.trim()) {
    lines.push('', '👤 Контакт клиента:');
    if (payload.clientName?.trim()) lines.push(`Имя: ${payload.clientName.trim()}`);
    if (payload.clientPhone?.trim()) lines.push(`Телефон: ${payload.clientPhone.trim()}`);
  }

  if (payload.files && payload.files.length > 0) {
    lines.push('', `📎 Вложений: ${payload.files.length}`);
  }

  return lines.join('\n');
}

/** Отправляет текстовое сообщение в Telegram */
async function sendTelegramMessage(
  token: string,
  chatId: string,
  topicId: number | undefined,
  text: string,
): Promise<void> {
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

/** Отправляет фото или документ в Telegram */
async function sendTelegramFile(
  token: string,
  chatId: string,
  topicId: number | undefined,
  file: FileAttachment,
  caption?: string,
): Promise<void> {
  const buffer = Buffer.from(file.data, 'base64');
  const isImage = file.type.startsWith('image/');
  const method = isImage ? 'sendPhoto' : 'sendDocument';
  const field = isImage ? 'photo' : 'document';

  const blob = new Blob([buffer], { type: file.type });
  const formData = new FormData();
  formData.append('chat_id', chatId);
  formData.append(field, blob, file.name);

  if (caption) {
    formData.append('caption', caption);
  }

  if (topicId) {
    formData.append('message_thread_id', String(topicId));
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    body: formData,
  });

  const data = await response.json() as { ok: boolean; description?: string };

  if (!response.ok || !data.ok) {
    throw new Error(data.description ?? `Telegram file error: ${response.status}`);
  }
}

/** Отправляет заявку и вложения в Telegram-группу */
async function sendOrderToTelegram(payload: TelegramOrderPayload): Promise<void> {
  const { token, chatId, topicId } = getTelegramConfig();
  const text = formatOrderText(payload);

  await sendTelegramMessage(token, chatId, topicId, text);

  if (!payload.files?.length) return;

  for (const file of payload.files) {
    await sendTelegramFile(token, chatId, topicId, file, `📎 ${file.name}`);
  }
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
    files: body.files,
  });

  return { success: true };
}

/** Serverless-обработчик POST /api/send-order */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const result = await handleSendOrder(req.body as OrderBody);
    return res.status(200).json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Ошибка отправки';
    return res.status(500).json({ error: message });
  }
}
