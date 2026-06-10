/**
 * Карта файла:
 * - WorkflowTimeline — пошаговая визуализация B2B-процесса
 */

import { useState } from 'react';
import { PenTool, Layers, Scissors, ShieldCheck, Truck, type LucideIcon } from 'lucide-react';
import { workflowSteps } from '../data/mockData';

const iconMap: Record<string, LucideIcon> = {
  'pen-tool': PenTool,
  layers: Layers,
  scissors: Scissors,
  'shield-check': ShieldCheck,
  truck: Truck,
};

/** Интерактивная временная шкала B2B-процесса */
export default function WorkflowTimeline() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <p className="text-sm font-medium uppercase tracking-widest text-sage dark:text-jade">Как мы работаем</p>
          <h2 className="font-serif text-3xl md:text-5xl font-medium text-graphite dark:text-offwhite">От идеи до склада маркетплейса</h2>
        </div>
        <div className="hidden lg:block relative">
          <div className="absolute top-12 left-0 right-0 h-px bg-gradient-to-r from-transparent via-sage/40 dark:via-jade/40 to-transparent" />
          <div className="grid grid-cols-5 gap-4">
            {workflowSteps.map((step) => {
              const Icon = iconMap[step.icon];
              const isActive = activeStep === step.id;
              return (
                <button key={step.id} onClick={() => setActiveStep(step.id)} className="group flex flex-col items-center text-center space-y-4 transition-all duration-300">
                  <div className={`relative w-24 h-24 rounded-3xl flex items-center justify-center transition-all duration-500 ${isActive ? 'bg-sage dark:bg-jade text-milk dark:text-night shadow-xl scale-110' : 'glass hover:shadow-lg hover:-translate-y-1'}`}>
                    <Icon className="w-8 h-8" />
                    <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-rose/80 dark:bg-indigo/80 text-milk text-xs font-bold flex items-center justify-center">{step.id}</span>
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-medium mb-1">{step.title}</h3>
                    <p className={`text-sm leading-relaxed transition-all duration-300 ${isActive ? 'text-graphite/80 dark:text-offwhite/80' : 'text-graphite/40 dark:text-offwhite/40'}`}>{step.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
        <div className="lg:hidden space-y-4">
          {workflowSteps.map((step, index) => {
            const Icon = iconMap[step.icon];
            const isActive = activeStep === step.id;
            return (
              <button key={step.id} onClick={() => setActiveStep(step.id)} className={`w-full flex items-start gap-4 p-5 rounded-3xl text-left transition-all duration-300 ${isActive ? 'glass shadow-lg' : 'hover:bg-sage/5 dark:hover:bg-jade/5'}`}>
                <div className="relative flex flex-col items-center">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isActive ? 'bg-sage dark:bg-jade text-milk dark:text-night' : 'glass'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  {index < workflowSteps.length - 1 && <div className="w-px h-8 bg-sage/20 dark:bg-jade/20 mt-2" />}
                </div>
                <div className="flex-1 pt-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-rose dark:text-lavender">Шаг {step.id}</span>
                    <h3 className="font-serif text-lg font-medium">{step.title}</h3>
                  </div>
                  <p className="text-sm text-graphite/60 dark:text-offwhite/60">{step.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
