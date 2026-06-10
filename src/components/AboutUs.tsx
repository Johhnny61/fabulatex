/**
 * Карта файла:
 * - AboutUs — секция «История любви к качеству» с CEO
 */

import { Award, Heart, Quote, MapPin, Phone } from 'lucide-react';
import { env } from '../config/env';

/** Секция о компании и личной ответственности CEO */
export default function AboutUs() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-sage/10 via-lavender/10 to-rose/10 dark:from-jade/10 dark:via-indigo/10 dark:to-sage/10 blur-2xl" />
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=700&fit=crop" alt="Евгений Пономаренко — CEO Fabula Tex" className="w-full aspect-[4/5] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-graphite/80 via-graphite/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <p className="font-serif text-2xl text-milk font-medium">Евгений Пономаренко</p>
                <p className="text-milk/70 text-sm mt-1">Основатель и CEO · {env.companyName}</p>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 glass rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-sage dark:text-jade" />
                <div>
                  <p className="font-serif text-2xl font-semibold">10+</p>
                  <p className="text-xs text-graphite/60 dark:text-offwhite/60">лет в производстве</p>
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-rose dark:text-lavender">
                <Heart className="w-4 h-4" />
                <span className="text-sm font-medium uppercase tracking-widest">О нас</span>
              </div>
              <h1 className="font-serif text-3xl md:text-5xl font-medium text-graphite dark:text-offwhite leading-tight">История любви к качеству</h1>
            </div>
            <div className="relative glass rounded-3xl p-6 md:p-8">
              <Quote className="absolute top-4 right-4 w-8 h-8 text-sage/20 dark:text-jade/20" />
              <p className="text-graphite/80 dark:text-offwhite/80 leading-relaxed text-lg">
                Каждая партия, которая уходит с нашей фабрики, — это отражение моего имени.
                За 10 лет мы выросли от небольшой швейной мастерской до полноценного производственного комплекса, но принцип остался прежним:{' '}
                <em className="text-sage dark:text-jade font-medium not-italic">забота о каждом стежке</em>.
              </p>
              <p className="mt-4 text-graphite/60 dark:text-offwhite/60 leading-relaxed">
                Мы понимаем, что для селлеров маркетплейсов качество — это не роскошь, а основа бизнеса.
                Поэтому лично контролирую ключевые этапы производства и открыт к прямому диалогу с каждым партнёром.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[{ value: '15 000 м²', label: 'производство' }, { value: '420+', label: 'швей' }, { value: 'ISO', label: 'стандарты' }].map((item) => (
                <div key={item.label} className="text-center p-4 rounded-2xl glass">
                  <p className="font-serif text-xl md:text-2xl font-semibold text-sage dark:text-jade">{item.value}</p>
                  <p className="text-xs text-graphite/50 dark:text-offwhite/50 mt-1 uppercase tracking-wider">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="glass rounded-3xl p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sage dark:text-jade flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Адрес</p>
                  <p className="text-sm text-graphite/60 dark:text-offwhite/60">{env.fullAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sage dark:text-jade flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium">Телефон</p>
                  <a href={`tel:${env.phone}`} className="text-sm text-sage dark:text-jade hover:underline">{env.phone}</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
