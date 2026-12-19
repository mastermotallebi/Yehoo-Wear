import type { CategoryId } from './categories';

import heroEditorialImg from '../assets/images/yehoo_hero_editorial_1797690262493.jpg';
import jacketBurgundyImg from '../assets/images/yehoo_jacket_burgundy_1797690262990.jpg';
import hoodiePatchworkImg from '../assets/images/yehoo_hoodie_patchwork_1797690263023.jpg';
import shirtOversizedImg from '../assets/images/yehoo_shirt_oversized_1797690260591.jpg';
import pantsWidelegImg from '../assets/images/yehoo_pants_wideleg_1797690261052.jpg';
import toteKnitwearImg from '../assets/images/yehoo_tote_knitwear_1797690264276.jpg';
import knitVestSvg from '../assets/images/yehoo_knit_vest.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface StyleLineCard {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-one-of-a-kind',
    eyebrow: 'دراپ تازه · تک‌نسخه و محدود',
    title: 'یهو مال تو میشه',
    subtitle:
      'پوشاک خاص، جسورانه و غیرتکراری برای ساخت استایل شخصی خودت — هر قطعه فقط به تعداد خیلی محدود.',
    ctaLabel: 'دیدن کت تک‌نسخه',
    targetProductId: 'yehoo-cord-jacket',
    image: heroEditorialImg,
    gradientBg: 'from-[#6a3231] via-[#5d2b2a] to-[#4e2322]',
  },
  {
    id: 'slide-patchwork',
    eyebrow: 'استایل کژوال اورسایز',
    title: 'هودی‌های تکه‌دوزی محدود',
    subtitle:
      'ترکیب کرم استخوانی، جو دوسر و شرابی عمیق با نمایش شفاف موجودی یا فروخته‌شدن هر سایز.',
    ctaLabel: 'بررسی هودی تکه‌دوزی',
    targetProductId: 'yehoo-patch-hoodie',
    image: hoodiePatchworkImg,
    gradientBg: 'from-[#6a3231] via-[#753837] to-[#562625]',
  },
  {
    id: 'slide-accessories',
    eyebrow: 'تکمیل‌کننده استایل',
    title: 'کیف‌های چهل‌تکه دست‌دوز',
    subtitle:
      'قطعات پارچه‌ای منحصربه‌فرد که هیچ دوتایشان کاملاً شبیه هم نیستند؛ برای استایل روزمره بی‌قید.',
    ctaLabel: 'مشاهده اکسسوری‌ها',
    targetCategory: 'accessories',
    image: toteKnitwearImg,
    gradientBg: 'from-[#6a3231] via-[#592827] to-[#773b3a]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-outerwear',
    tag: 'تک‌نسخه',
    title: 'کت و اورشرت خاص',
    subtitle: 'مخمل، جین و چهارخانه',
    categoryId: 'outerwear',
    image: jacketBurgundyImg,
    surfaceGradient: 'from-[#6a3231] via-[#5f2b2a] to-[#522423]',
  },
  {
    id: 'quad-tops',
    tag: 'استایل آزاد',
    title: 'هودی و پیراهن',
    subtitle: 'تکه‌دوزی و راه‌راه وینتیج',
    categoryId: 'tops',
    image: shirtOversizedImg,
    surfaceGradient: 'from-[#6a3231] via-[#743a38] to-[#592827]',
  },
  {
    id: 'quad-bottoms',
    tag: 'کژوال روزمره',
    title: 'شلوار واید کارپنتر',
    subtitle: 'راحت، مقاوم و ماندگار',
    categoryId: 'bottoms',
    image: pantsWidelegImg,
    surfaceGradient: 'from-[#5e2b2a] via-[#6a3231] to-[#4f2423]',
  },
  {
    id: 'quad-knit',
    tag: 'لایه‌پوشی',
    title: 'بافت و اکسسوری',
    subtitle: 'جلیقه، شال و کلاه',
    categoryId: 'knitwear',
    image: knitVestSvg,
    surfaceGradient: 'from-[#6a3231] via-[#7b3d3b] to-[#592827]',
  },
];

export const STYLE_LINES_ROW_1: StyleLineCard[] = [
  { id: 's-1', name: 'One of a Kind', subtitle: 'قطعات تک‌نسخه بدون تکرار' },
  { id: 's-2', name: 'Vintage Cut', subtitle: 'برش‌های آزاد و کلاسیک' },
  { id: 's-3', name: 'Corduroy Club', subtitle: 'بافت گرم مخمل کبریتی' },
  { id: 's-4', name: 'Patchwork Lab', subtitle: 'ترکیب خلاقانه پارچه‌ها' },
  { id: 's-5', name: 'Archive Drop', subtitle: 'ثبت شفاف مدل‌های فروخته‌شده' },
  { id: 's-6', name: 'Layering Notes', subtitle: 'مناسب ست‌کردن چهارفصل' },
];

export const STYLE_LINES_ROW_2: StyleLineCard[] = [
  { id: 's-7', name: 'Yehoo Wear', subtitle: 'یهو مال تو میشه' },
  { id: 's-8', name: 'Small Batch', subtitle: 'تولید در تیراژ محدود' },
  { id: 's-9', name: 'Washed Twill', subtitle: 'رنگ‌های شسته‌شده و طبیعی' },
  { id: 's-10', name: 'Handmade Tote', subtitle: 'اکسسوری‌های چهل‌تکه دست‌دوز' },
  { id: 's-11', name: 'Boxy Silhouette', subtitle: 'فرم‌های جسورانه و جوان‌پسند' },
  { id: 's-12', name: 'Quiet Contrast', subtitle: 'دوخت برجسته کرم روی زرشکی' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-outerwear',
    title: 'کت و اورشرت‌های تک‌نسخه',
    subtitle: 'از مخمل کبریتی زرشکی تا آرشیو جین و چهارخانه',
    categoryId: 'outerwear',
    image: jacketBurgundyImg,
  },
  {
    id: 'spot-accessories',
    title: 'کیف و اکسسوری‌های دست‌دوز',
    subtitle: 'تکمیل‌کننده‌های متفاوت برای استایل هر روز',
    categoryId: 'accessories',
    image: toteKnitwearImg,
  },
];
