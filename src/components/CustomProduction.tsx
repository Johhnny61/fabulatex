/**
 * Карта файла:
 * - CustomProduction — секция OEM/ODM с просчётом стоимости и загрузкой эскизов
 */

import { useCallback, useState } from 'react';
import { Upload, ClipboardList, Send, FileImage, X } from 'lucide-react';
import { garmentTypes, fabricOptions } from '../data/mockData';
import { buildCustomProductionMessage } from '../utils/messaging';
import ContactRequestModal from './ContactRequestModal';

/** Секция индивидуального пошива с формой просчёта */
export default function CustomProduction() {
  const [garmentType, setGarmentType] = useState(garmentTypes[0].id);
  const [customGarment, setCustomGarment] = useState('');
  const [fabric, setFabric] = useState(fabricOptions[0].id);
  const [customFabric, setCustomFabric] = useState('');
  const [volume, setVolume] = useState(3000);
  const [notes, setNotes] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  const garmentLabel = garmentType === 'other'
    ? customGarment.trim() || 'Другое (не указано)'
    : garmentTypes.find((g) => g.id === garmentType)?.label ?? '';

  const fabricLabel = fabric === 'other'
    ? customFabric.trim() || 'Другое (не указано)'
    : fabricOptions.find((f) => f.id === fabric)?.label ?? '';

  /** Обрабатывает загруженные файлы */
  const handleFiles = useCallback((fileList: FileList | null) => {
    if (!fileList) return;
    const newFiles = Array.from(fileList).filter((f) => f.type.startsWith('image/') || f.type === 'application/pdf');
    setFiles((prev) => [...prev, ...newFiles].slice(0, 5));
  }, []);

  /** Обработчик drop для drag-and-drop зоны */
  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  /** Удаляет файл из списка загруженных */
  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  /** Формирует сообщение и открывает модалку контактов */
  const handleSubmit = () => {
    setContactOpen(true);
  };

  const requestMessage = buildCustomProductionMessage({
    garmentType: garmentLabel,
    fabric: fabricLabel,
    volume,
    notes,
    filesCount: files.length,
  });

  return (
    <section id="custom" className="py-20 md:py-28 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-sage/5 dark:via-jade/5 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm font-medium uppercase tracking-widest text-rose dark:text-lavender">OEM / ODM</p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-graphite dark:text-offwhite">Индивидуальный пошив</h2>
          <p className="text-graphite/60 dark:text-offwhite/60 max-w-2xl mx-auto">Пришлите технический эскиз — мы рассчитаем стоимость, подберём ткань и запустим образец за 7 дней.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="glass rounded-3xl p-6 md:p-8 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <ClipboardList className="w-5 h-5 text-sage dark:text-jade" />
              <h3 className="font-serif text-xl font-medium">Просчёт стоимости</h3>
            </div>
            <div className="space-y-5">
              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-2 block">Тип изделия</label>
                <select value={garmentType} onChange={(e) => setGarmentType(e.target.value)} className="w-full px-4 py-3 rounded-2xl glass border-0 text-sm font-medium outline-none focus:ring-2 focus:ring-sage/40 dark:focus:ring-jade/40">
                  {garmentTypes.map((g) => <option key={g.id} value={g.id}>{g.label}</option>)}
                </select>
                {garmentType === 'other' && (
                  <input type="text" value={customGarment} onChange={(e) => setCustomGarment(e.target.value)} placeholder="Укажите тип изделия" className="w-full mt-2 px-4 py-3 rounded-2xl glass border-0 text-sm outline-none focus:ring-2 focus:ring-sage/40 dark:focus:ring-jade/40" />
                )}
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-2 block">Ткань</label>
                <select value={fabric} onChange={(e) => setFabric(e.target.value)} className="w-full px-4 py-3 rounded-2xl glass border-0 text-sm font-medium outline-none focus:ring-2 focus:ring-sage/40 dark:focus:ring-jade/40">
                  {fabricOptions.map((f) => <option key={f.id} value={f.id}>{f.label}</option>)}
                </select>
                {fabric === 'other' && (
                  <input type="text" value={customFabric} onChange={(e) => setCustomFabric(e.target.value)} placeholder="Укажите тип ткани" className="w-full mt-2 px-4 py-3 rounded-2xl glass border-0 text-sm outline-none focus:ring-2 focus:ring-sage/40 dark:focus:ring-jade/40" />
                )}
              </div>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50">Объём партии</label>
                  <span className="text-sm font-semibold text-sage dark:text-jade">{volume.toLocaleString('ru-RU')} шт</span>
                </div>
                <input type="range" min="1000" max="10000" step="500" value={volume} onChange={(e) => setVolume(Number(e.target.value))} className="w-full h-2 rounded-full appearance-none bg-sage/20 dark:bg-jade/20 accent-sage dark:accent-jade cursor-pointer" />
                <div className="flex justify-between text-xs text-graphite/40 dark:text-offwhite/40 mt-1">
                  <span>1 000</span>
                  <span>5 000</span>
                  <span>10 000</span>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold uppercase tracking-widest text-graphite/50 dark:text-offwhite/50 mb-2 block">Комментарий</label>
                <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3} placeholder="Опишите детали: крой, фурнитура, брендирование..." className="w-full px-4 py-3 rounded-2xl glass border-0 text-sm outline-none focus:ring-2 focus:ring-sage/40 dark:focus:ring-jade/40 resize-none" />
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }} onDragLeave={() => setIsDragging(false)} onDrop={handleDrop} className={`glass rounded-3xl p-8 border-2 border-dashed transition-all duration-300 ${isDragging ? 'border-sage dark:border-jade bg-sage/5 dark:bg-jade/5' : 'border-sage/20 dark:border-jade/20'}`}>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 rounded-2xl bg-sage/10 dark:bg-jade/10 flex items-center justify-center mx-auto">
                  <Upload className="w-7 h-7 text-sage dark:text-jade" />
                </div>
                <div>
                  <p className="font-medium">Загрузите технический эскиз</p>
                  <p className="text-sm text-graphite/50 dark:text-offwhite/50 mt-1">PNG, JPG или PDF · до 5 файлов</p>
                </div>
                <label className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl glass font-medium text-sm cursor-pointer hover:shadow-md transition-all">
                  <FileImage className="w-4 h-4" />
                  Выбрать файлы
                  <input type="file" multiple accept="image/*,.pdf" className="hidden" onChange={(e) => handleFiles(e.target.files)} />
                </label>
              </div>
            </div>
            {files.length > 0 && (
              <div className="glass rounded-3xl p-4 space-y-2">
                {files.map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-sage/5 dark:bg-jade/5">
                    <div className="flex items-center gap-3 min-w-0">
                      <FileImage className="w-5 h-5 text-sage dark:text-jade flex-shrink-0" />
                      <span className="text-sm truncate">{file.name}</span>
                    </div>
                    <button onClick={() => removeFile(i)} className="p-1 hover:bg-sage/10 rounded-lg"><X className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            )}
            <button onClick={handleSubmit} className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-graphite dark:bg-jade text-milk dark:text-night font-semibold hover:shadow-xl hover:-translate-y-0.5 transition-all">
              <Send className="w-5 h-5" />
              Отправить заявку
            </button>
          </div>
        </div>
      </div>
      <ContactRequestModal
        isOpen={contactOpen}
        onClose={() => { setContactOpen(false); setFiles([]); }}
        message={requestMessage}
        title="Отправить заявку на пошив"
        attachments={files}
      />
    </section>
  );
}
