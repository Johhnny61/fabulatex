/**
 * Карта файла:
 * - submitOrderToTelegram — отправка заявки на серверный API
 */

import type { FileAttachment } from './files';
import { filesToAttachments } from './files';

interface SubmitOrderParams {
  message: string;
  clientName?: string;
  clientPhone?: string;
  files?: File[];
}

/** Отправляет заявку в Telegram-группу через backend API */
export async function submitOrderToTelegram({
  message,
  clientName,
  clientPhone,
  files = [],
}: SubmitOrderParams): Promise<void> {
  const attachments = files.length > 0 ? await filesToAttachments(files) : [];

  const response = await fetch('/api/send-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      channel: 'Форма на сайте',
      clientName,
      clientPhone,
      files: attachments,
    }),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({})) as { error?: string };
    throw new Error(data.error ?? 'Не удалось отправить заявку');
  }
}

export type { FileAttachment };
