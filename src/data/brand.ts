import lajeLogoImg from '../assets/images/laje_logo.jpg';

export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  primaryOnDark: string;
  accentLight: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'laje_collection',
  persianName: 'لاژه کالکشن',
  latinName: 'LAJE Collection',
  domainTitle: 'کیف‌های زنانه و دخترانه',
  slogan: 'مینیمال، خاص و همگام با استایل تو',
  description:
    'پیش‌نمایش فروشگاه اینترنتی لاژه کالکشن — کلکسیون منتخب کیف‌های زنانه و دخترانه با تمرکز بر طراحی‌های شیک، خاص، مینیمال و مدرن برای استایل‌های روزمره، کژوال و مجلسی.',
  previewNotice:
    'پیش‌نمایش طراحی لاژه کالکشن؛ مشخصات، موجودی و قیمت‌های ثبت‌شده صرفاً نمونه هستند.',
  logoUrl: lajeLogoImg,
  palette: {
    primary: '#16265c',
    primaryHover: '#0e1a42',
    primarySoft: 'rgba(22, 38, 92, 0.09)',
    primaryOnDark: '#2c4696',
    accentLight: '#a6bcf2',
    secondary: '#284b63',
    background: '#f7f6f3',
    surface: '#ffffff',
    surfaceAlt: '#efede8',
    text: '#111629',
    muted: '#5c6375',
    border: '#e3e0d8',
    dark: '#12182b',
    darkElevated: '#1b2440',
  },
  searchKeywords: [
    'کیف دوشی',
    'توت‌بگ',
    'کراس‌بادی',
    'کیف مجلسی',
    'مینی‌بگ',
    'کیف پول',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-primary-on-dark', palette.primaryOnDark);
  root.style.setProperty('--brand-accent-light', palette.accentLight);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
