/**
 * Карта файла:
 * - env — контактные и адресные данные из переменных окружения
 */

/** Возвращает значение env или запасной вариант */
function getEnv(key: keyof ImportMetaEnv, fallback: string): string {
  return import.meta.env[key] || fallback;
}

/** Контактные и адресные данные компании из .env */
export const env = {
  whatsapp: getEnv('VITE_WHATSAPP_NUMBER', '996700123456'),
  telegram: getEnv('VITE_TELEGRAM_USERNAME', 'fabulatex'),
  phone: getEnv('VITE_PHONE', '+996700123456'),
  address: getEnv('VITE_ADDRESS', 'ул. Примерная 12, промзона'),
  city: getEnv('VITE_CITY', 'Бишкек'),
  country: getEnv('VITE_COUNTRY', 'Кыргызстан'),
  companyName: getEnv('VITE_COMPANY_NAME', 'Fabula Tex'),
  fullAddress: `${getEnv('VITE_ADDRESS', 'ул. Примерная 12, промзона')}, ${getEnv('VITE_CITY', 'Бишкек')}, ${getEnv('VITE_COUNTRY', 'Кыргызстан')}`,
};
