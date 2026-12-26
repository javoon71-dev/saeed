export type PanelId = 'labs' | 'studio' | 'openings' | 'shop' | 'contact' | null;

export type ContactMode = 'pitch' | 'apply' | 'hello';

export type LabCategory = 'All' | 'Interfaces' | 'Systems' | 'Audio';

export interface LabProject {
  id: string;
  title: string;
  category: Exclude<LabCategory, 'All'>;
  year: string;
  stage: string;
  summary: string;
  details: string;
  outcome: string;
}

export interface StudioCapability {
  index: string;
  title: string;
  description: string;
}

export interface OperatingPhase {
  index: string;
  title: string;
  duration: string;
  description: string;
}

export interface SelectedWorkItem {
  client: string;
  year: string;
  discipline: string;
  summary: string;
  metric: string;
}

export type RoleDepartment = 'All' | 'Design' | 'Engineering' | 'Operations';

export interface OpenRole {
  id: string;
  title: string;
  department: Exclude<RoleDepartment, 'All'>;
  location: string;
  format: string;
  compensation: string;
  summary: string;
  responsibilities: string[];
}

export interface ShopProduct {
  id: string;
  title: string;
  edition: string;
  category: string;
  price: number;
  description: string;
  details: string;
  inStock: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
}
