/**
 * Карта файла:
 * - Product, CatalogFilters, OrderMatrix, ContactChannel и прочие типы приложения
 */

export type ProductCategory = 'hoodies' | 'tshirts' | 'pants';
export type SeasonId = 'all' | 'ss' | 'fw' | 'all-season';
export type ContactChannel = 'whatsapp' | 'telegram' | 'phone';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  season: Exclude<SeasonId, 'all'>;
  gsm: number;
  moq: number;
  wholesalePrice: number;
  currency: string;
  colors: string[];
  sizes: string[];
  composition: string;
  description: string;
  image: string;
  hoverImage: string;
  badge: string | null;
  leadTime: string;
}

export interface CatalogFilters {
  category: ProductCategory | 'all';
  season: SeasonId;
  gsm: string;
  moq: string;
  colors: string[];
}

export type OrderMatrix = Record<string, string>;

export interface Category {
  id: ProductCategory;
  label: string;
  icon: string;
}

export interface SeasonOption {
  id: SeasonId;
  label: string;
}

export interface GsmOption {
  id: string;
  label: string;
  range: [number, number];
}

export interface MoqOption {
  id: string;
  label: string;
  max: number;
}

export interface ColorOption {
  id: string;
  label: string;
  hex: string;
}

export interface FactoryStat {
  value: number;
  suffix: string;
  label: string;
  prefix: string;
}

export interface WorkflowStep {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface GarmentType {
  id: string;
  label: string;
  basePrice: number;
}

export interface FabricOption {
  id: string;
  label: string;
  multiplier: number;
}

export interface SizeChart {
  headers: string[];
  rows: string[][];
}

export type SizeCharts = Record<ProductCategory, SizeChart>;

export interface ClientContact {
  name: string;
  phone: string;
}

export interface CustomProductionFormData {
  garmentType: string;
  fabric: string;
  volume: number;
  notes: string;
  filesCount: number;
}
