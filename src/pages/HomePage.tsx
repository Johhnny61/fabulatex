/**
 * Карта файла:
 * - HomePage — главная страница лендинга
 */

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import StatsTicker from '../components/StatsTicker';
import WorkflowTimeline from '../components/WorkflowTimeline';
import Catalog from '../components/Catalog';
import CustomProduction from '../components/CustomProduction';

/** Главная страница с основными секциями */
export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const timer = setTimeout(() => {
        document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [location.hash]);

  return (
    <>
      <Hero />
      <StatsTicker />
      <WorkflowTimeline />
      <Catalog />
      <CustomProduction />
    </>
  );
}
