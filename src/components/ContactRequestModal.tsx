/**
 * Карта файла:
 * - ContactRequestModal — модальное окно: мессенджеры сразу, бот — по кнопке «Отправить»
 */

import { useEffect, useState } from 'react';
import { X, MessageCircle, Send, Phone, Loader2, CheckCircle2 } from 'lucide-react';
import type { ContactChannel } from '../types';
import { appendClientContact, openContactChannel } from '../utils/messaging';
import { submitOrderToTelegram } from '../utils/submitOrder';

interface ContactRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  title?: string;
  submitLabel?: string;
  attachments?: File[];
}

const channels: { id: ContactChannel; label: string; icon: typeof MessageCircle }[] = [
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { id: 'telegram', label: 'Telegram', icon: Send },
  { id: 'phone', label: 'Звонок', icon: Phone },
];

/** Модальное окно: мессенджеры открываются сразу, бот — при отправке контактов */
export default function ContactRequestModal({
  isOpen,
  onClose,
  message,
  title = 'Как с вами связаться?',
  submitLabel = 'Отправить заявку',
  attachments = [],
}: ContactRequestModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setName('');
      setPhone('');
      setError('');
      setIsSubmitting(false);
      setIsSuccess(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  /** Сразу открывает WhatsApp, Telegram или звонок с текстом заявки */
  const handleChannelClick = (channel: ContactChannel) => {
    openContactChannel(channel, message);
  };

  /** Отправляет заявку в Telegram-группу через бота (только с контактами) */
  const handleSubmit = async () => {
    if (!name.trim() && !phone.trim()) {
      setError('Укажите имя или номер телефона');
      return;
    }

    setIsSubmitting(true);
    setError('');

    const finalMessage = appendClientContact(message, { name, phone });

    try {
      await submitOrderToTelegram({
        message: finalMessage,
        clientName: name,
        clientPhone: phone,
        files: attachments,
      });

      setIsSuccess(true);
      setTimeout(() => onClose(), 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка отправки заявки');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-graphite/50 dark:bg-night/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full md:max-w-md glass rounded-t-3xl md:rounded-3xl shadow-2xl animate-fade-in p-6 md:p-8">
        <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-xl hover:bg-sage/10 transition-colors" aria-label="Закрыть">
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-serif text-xl font-medium pr-8 mb-2">{title}</h3>
        <p className="text-sm text-graphite/50 dark:text-offwhite/50 mb-6">
          Напишите нам напрямую или оставьте контакты — мы перезвоним
        </p>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {channels.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              disabled={isSubmitting}
              onClick={() => handleChannelClick(id)}
              className="flex flex-col items-center gap-2 p-4 rounded-2xl glass hover:shadow-md hover:bg-sage/10 dark:hover:bg-jade/10 transition-all disabled:opacity-50"
            >
              <Icon className="w-6 h-6 text-sage dark:text-jade" />
              <span className="text-xs font-medium">{label}</span>
            </button>
          ))}
        </div>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-sage/15 dark:border-jade/15" />
          </div>
          <div className="relative flex justify-center">
            <span className="px-3 text-xs text-graphite/50 dark:text-offwhite/50 bg-milk/80 dark:bg-night/80">
              или оставьте свои контакты
            </span>
          </div>
        </div>

        {attachments.length > 0 && (
          <p className="text-xs text-sage dark:text-jade mb-4">
            📎 К заявке прикреплено файлов: {attachments.length}
          </p>
        )}

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-2 block">
              Как нам к вам обращаться?
            </label>
            <input
              type="text"
              value={name}
              disabled={isSubmitting}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ваше имя"
              className="w-full px-4 py-3 rounded-2xl glass border-0 text-sm outline-none focus:ring-2 focus:ring-sage/40 dark:focus:ring-jade/40 disabled:opacity-50"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-2 block">
              Номер телефона
            </label>
            <input
              type="tel"
              value={phone}
              disabled={isSubmitting}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 (___) ___-__-__"
              className="w-full px-4 py-3 rounded-2xl glass border-0 text-sm outline-none focus:ring-2 focus:ring-sage/40 dark:focus:ring-jade/40 disabled:opacity-50"
            />
          </div>
        </div>

        {error && <p className="mt-3 text-sm text-rose dark:text-lavender">{error}</p>}
        {isSuccess && (
          <p className="mt-3 text-sm text-sage dark:text-jade flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" />
            Заявка отправлена — мы свяжемся с вами
          </p>
        )}

        <button
          onClick={handleSubmit}
          disabled={isSubmitting || isSuccess}
          className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-graphite dark:bg-jade text-milk dark:text-night font-semibold text-sm hover:shadow-xl transition-all disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Отправка...
            </>
          ) : (
            submitLabel
          )}
        </button>
      </div>
    </div>
  );
}
