export type CategoryId =
  | 'all'
  | 'outerwear'
  | 'tops'
  | 'bottoms'
  | 'knitwear'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه آیتم‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام لباس‌ها و اکسسوری‌های خاص و تک‌نسخه در پیش‌نمایش یهو',
  },
  {
    id: 'outerwear',
    title: 'کت و اورشرت',
    shortTitle: 'کت',
    description: 'کت‌های کوتاه مخمل، جلیقه‌های جین و اورشرت‌های آرشیو تک‌نسخه',
  },
  {
    id: 'tops',
    title: 'هودی و پیراهن',
    shortTitle: 'بالاپوش',
    description: 'هودی‌های تکه‌دوزی اورسایز و پیراهن‌های راه‌راه با موجودی محدود',
  },
  {
    id: 'bottoms',
    title: 'شلوار آزاد',
    shortTitle: 'شلوار',
    description: 'شلوارهای واید کارپنتر و استایل‌های کژوال روزمره',
  },
  {
    id: 'knitwear',
    title: 'بافت و لایه‌پوشی',
    shortTitle: 'بافت',
    description: 'جلیقه و شال‌های بافت مناسب استایل‌های خلاقانه و پاییزی',
  },
  {
    id: 'accessories',
    title: 'کیف و اکسسوری',
    shortTitle: 'اکسسوری',
    description: 'کیف‌های چهل‌تکه دست‌دوز و کلاه‌های بافت کوتاه یهو',
  },
];
