/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_NUMBER: string;
  readonly VITE_TELEGRAM_USERNAME: string;
  readonly VITE_PHONE: string;
  readonly VITE_ADDRESS: string;
  readonly VITE_COMPANY_NAME: string;
  readonly VITE_CITY: string;
  readonly VITE_COUNTRY: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
