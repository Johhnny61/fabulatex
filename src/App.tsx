/**
 * Карта файла:
 * - App — корневой компонент с роутингом
 */

import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingContact from './components/FloatingContact';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';

/** Корневой компонент лендинга Fabula Tex */
export default function App() {
  return (
    <div className="min-h-screen bg-milk dark:bg-night text-graphite dark:text-offwhite transition-colors duration-500">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingContact />
    </div>
  );
}
