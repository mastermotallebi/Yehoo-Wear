export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
  cream: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  logoWordmark: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  logoUrl: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'yehoo_wear',
  persianName: 'یهو',
  latinName: 'Yehoo Wear',
  logoWordmark: 'yehoo',
  domainTitle: 'پوشاک خاص و تک‌نسخه',
  slogan: 'یهو مال تو میشه',
  description:
    'پیش‌نمایش فروشگاه اینترنتی یهو (Yehoo Wear) برای نمایش پوشاک خاص، کژوال و مدل‌های تک‌نسخه با موجودی محدود. تمرکز ما بر ساخت استایل شخصی، خلاقانه و غیرتکراری با شفافیت در وضعیت موجود یا فروخته‌شده هر قطعه است.',
  previewNotice:
    'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها، موجودی تک‌نسخه‌ها و شرایط خرید نمونه و نمایشی هستند.',
  logoUrl: `${import.meta.env.BASE_URL}assets/aistudio/865840921_18100730261105194_7181731797269084754_n_1297d434.jpg`,
  palette: {
    primary: '#6a3231',
    primaryHover: '#562625',
    primarySoft: 'rgba(106, 50, 49, 0.12)',
    secondary: '#3d6b5a',
    background: '#f0ece1',
    surface: '#ffffff',
    surfaceAlt: '#e7e1d3',
    text: '#2e1818',
    muted: '#6e5a56',
    border: '#ddd5c6',
    dark: '#6a3231',
    darkElevated: '#592827',
    cream: '#f0ece1',
  },
  searchKeywords: [
    'کت مخمل کبریتی',
    'هودی تکه‌دوزی',
    'پیراهن راه‌راه',
    'شلوار واید کارپنتر',
    'کیف چهل‌تکه',
    'شال بافت',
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
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
  root.style.setProperty('--brand-cream', palette.cream);
}
