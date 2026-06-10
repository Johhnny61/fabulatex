/**
 * Карта файла:
 * - FloatingContact — плавающая кнопка связи с bloom-эффектом
 */

import { useState } from 'react';
import { MessageCircle, Phone, Send } from 'lucide-react';
import { env } from '../config/env';

const contacts = [
  { id: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, href: `https://wa.me/${env.whatsapp}`, color: 'bg-sage dark:bg-jade' },
  { id: 'telegram', label: 'Telegram', icon: Send, href: `https://t.me/${env.telegram}`, color: 'bg-rose dark:bg-indigo' },
  { id: 'phone', label: 'Звонок', icon: Phone, href: `tel:${env.phone}`, color: 'bg-graphite dark:bg-indigo' },
] as const;

/** Плавающая кнопка связи с анимацией раскрытия */
export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="flex flex-col items-end gap-3 animate-bloom">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <a
                key={contact.id}
                href={contact.href}
                target={contact.id !== 'phone' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group flex items-center gap-3 animate-fade-in"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <span className="px-3 py-1.5 rounded-xl text-xs font-medium bg-graphite/90 dark:bg-night/90 text-milk shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {contact.label}
                </span>
                <span className={`w-12 h-12 rounded-2xl ${contact.color} text-milk flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 transition-all`}>
                  <Icon className="w-5 h-5" />
                </span>
              </a>
            );
          })}
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-500 ring-4 ring-sage/30 dark:ring-jade/40 ${
          isOpen
            ? 'bg-graphite dark:bg-indigo text-milk scale-95'
            : 'bg-sage dark:bg-jade text-milk hover:scale-110 hover:shadow-[0_8px_32px_rgba(139,154,125,0.5)]'
        }`}
        aria-label={isOpen ? 'Закрыть контакты' : 'Связаться с нами'}
      >
        <Phone className={`w-7 h-7 transition-transform duration-300 ${isOpen ? 'rotate-12' : ''}`} />
      </button>
    </div>
  );
}
