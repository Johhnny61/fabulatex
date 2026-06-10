/**
 * Карта файла:
 * - ContactRequestModal — модальное окно выбора канала связи и ввода контактов
 */

import { useEffect, useState } from 'react';
import { X, MessageCircle, Send, Phone } from 'lucide-react';
import type { ContactChannel } from '../types';
import { appendClientContact, openContactChannel } from '../utils/messaging';

interface ContactRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  title?: string;
  submitLabel?: string;
}

const channels: { id: ContactChannel; label: string; icon: typeof MessageCircle }[] = [
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle },
  { id: 'telegram', label: 'Telegram', icon: Send },
  { id: 'phone', label: 'Звонок', icon: Phone },
];

/** Модальное окно выбора соцсети и ввода контактов клиента */
export default function ContactRequestModal({
  isOpen,
  onClose,
  message,
  title = 'Как с вами связаться?',
  submitLabel = 'Отправить заявку',
}: ContactRequestModalProps) {
  const [channel, setChannel] = useState<ContactChannel | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setChannel(null);
      setName('');
      setPhone('');
      setError('');
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  /** Отправляет заявку через выбранный канал */
  const handleSubmit = () => {
    if (!channel) {
      setError('Выберите способ связи');
      return;
    }

    const finalMessage = appendClientContact(message, { name, phone });
    openContactChannel(channel, finalMessage);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end md:items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-graphite/50 dark:bg-night/70 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full md:max-w-md glass rounded-t-3xl md:rounded-3xl shadow-2xl animate-fade-in p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-xl hover:bg-sage/10 transition-colors"
          aria-label="Закрыть"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 className="font-serif text-xl font-medium pr-8 mb-6">{title}</h3>

        <div className="grid grid-cols-3 gap-3 mb-6">
          {channels.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => { setChannel(id); setError(''); }}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all ${
                channel === id
                  ? 'bg-sage dark:bg-jade text-milk dark:text-night shadow-lg scale-105'
                  : 'glass hover:shadow-md'
              }`}
            >
              <Icon className="w-6 h-6" />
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

        <div className="space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-2 block">
              Как нам к вам обращаться?
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ваше имя"
              className="w-full px-4 py-3 rounded-2xl glass border-0 text-sm outline-none focus:ring-2 focus:ring-sage/40 dark:focus:ring-jade/40"
            />
          </div>

          <div>
            <label className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-2 block">
              Номер телефона
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7 (___) ___-__-__"
              className="w-full px-4 py-3 rounded-2xl glass border-0 text-sm outline-none focus:ring-2 focus:ring-sage/40 dark:focus:ring-jade/40"
            />
          </div>
        </div>

        {error && (
          <p className="mt-3 text-sm text-rose dark:text-lavender">{error}</p>
        )}

        <button
          onClick={handleSubmit}
          className="w-full mt-6 flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-graphite dark:bg-jade text-milk dark:text-night font-semibold text-sm hover:shadow-xl transition-all"
        >
          {submitLabel}
        </button>
      </div>
    </div>
  );
}
