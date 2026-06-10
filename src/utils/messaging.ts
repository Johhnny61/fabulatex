/**
 * Карта файла:
 * - buildWhatsAppOrderMessage — сообщение оптового заказа
 * - buildCustomProductionMessage — сообщение индивидуального пошива
 * - appendClientContact — дополняет сообщение контактами клиента
 * - openContactChannel — открывает выбранный канал связи
 */

import { env } from '../config/env';
import { colors as colorPalette } from '../data/mockData';
import type { ClientContact, ContactChannel, CustomProductionFormData, OrderMatrix, Product } from '../types';

/** Возвращает русское название цвета по id */
function getColorLabel(colorId: string): string {
  return colorPalette.find((c) => c.id === colorId)?.label ?? colorId;
}

/** Формирует структурированное сообщение оптового заказа */
export function buildWhatsAppOrderMessage(product: Product, matrix: OrderMatrix): string {
  const lines: string[] = [];
  let totalQty = 0;

  product.colors.forEach((colorId) => {
    const colorLabel = getColorLabel(colorId);
    const sizeEntries: string[] = [];

    product.sizes.forEach((size) => {
      const qty = parseInt(matrix[`${colorId}-${size}`], 10) || 0;
      if (qty > 0) {
        sizeEntries.push(`${size} (${qty} шт)`);
        totalQty += qty;
      }
    });

    if (sizeEntries.length > 0) {
      lines.push(`- ${colorLabel}: ${sizeEntries.join(', ')}`);
    }
  });

  if (totalQty === 0) {
    return 'Здравствуйте! Хочу обсудить индивидуальный пошив и оптовое сотрудничество с фабрикой Fabula Tex. Подскажите, пожалуйста, условия и сроки.';
  }

  return `Здравствуйте! Меня интересует оптовый заказ у фабрики Fabula Tex.
Модель: ${product.name}
Плотность/Ткань: ${product.gsm} г/м² — ${product.composition}

Детали заказа:
${lines.join('\n')}

Итоговое количество: ${totalQty} шт.
Сориентируйте, пожалуйста, по стоимости и срокам.`;
}

/** Формирует сообщение для заявки на индивидуальный пошив */
export function buildCustomProductionMessage(data: CustomProductionFormData): string {
  const { garmentType, fabric, volume, notes, filesCount } = data;
  const filesNote = filesCount > 0 ? `\nПрикреплено файлов: ${filesCount}` : '';

  return `Здравствуйте! Интересует индивидуальный пошив (OEM/ODM) у Fabula Tex.

Тип изделия: ${garmentType}
Ткань: ${fabric}
Объём: ${volume} шт.
${notes ? `\nКомментарий: ${notes}` : ''}${filesNote}

Прошу рассчитать стоимость и сроки производства.`;
}

/** Дополняет сообщение контактными данными клиента */
export function appendClientContact(message: string, contact: ClientContact): string {
  if (!contact.name.trim() && !contact.phone.trim()) return message;

  const parts: string[] = [];
  if (contact.name.trim()) parts.push(`Имя: ${contact.name.trim()}`);
  if (contact.phone.trim()) parts.push(`Телефон: ${contact.phone.trim()}`);

  return `${message}\n\nКонтакт для связи:\n${parts.join('\n')}`;
}

/** Открывает выбранный канал связи с предзаполненным сообщением */
export function openContactChannel(channel: ContactChannel, message: string): void {
  const encoded = encodeURIComponent(message);

  switch (channel) {
    case 'whatsapp':
      window.open(`https://wa.me/${env.whatsapp}?text=${encoded}`, '_blank');
      break;
    case 'telegram':
      window.open(`https://t.me/${env.telegram}?text=${encoded}`, '_blank');
      break;
    case 'phone':
      window.open(`tel:${env.phone}`, '_self');
      break;
  }
}
