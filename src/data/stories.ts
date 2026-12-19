import type { CategoryId } from './categories';

import jacketBurgundyImg from '../assets/images/yehoo_jacket_burgundy_1797690262990.jpg';
import hoodiePatchworkImg from '../assets/images/yehoo_hoodie_patchwork_1797690263023.jpg';
import shirtOversizedImg from '../assets/images/yehoo_shirt_oversized_1797690260591.jpg';
import pantsWidelegImg from '../assets/images/yehoo_pants_wideleg_1797690261052.jpg';
import toteKnitwearImg from '../assets/images/yehoo_tote_knitwear_1797690264276.jpg';
import knitVestSvg from '../assets/images/yehoo_knit_vest.svg';
import denimVestSvg from '../assets/images/yehoo_denim_vest.svg';
import ribBeanieSvg from '../assets/images/yehoo_rib_beanie.svg';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  coverImage: string;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-cord-jacket',
    title: 'کت تک‌نسخه',
    coverImage: jacketBurgundyImg,
    badge: '۱ از ۱',
    slides: [
      {
        id: 'st-1-1',
        headline: 'کت کوتاه مخمل کبریتی زرشکی',
        caption: 'یک نسخه منحصربه‌فرد با دوخت کرم و دکمه برنجی مات — اگر پسندیدی، منتظر نمون.',
        accentLabel: 'آیتم تک‌نسخه',
        targetProductId: 'yehoo-cord-jacket',
        gradientClass: 'from-[#6a3231] via-[#5d2b2a] to-[#4e2322]',
      },
      {
        id: 'st-1-2',
        headline: 'وضعیت موجودی شفاف و دقیق',
        caption: 'هر تک‌نسخه بعد از ثبت سفارش به‌سرعت از حالت موجود خارج و وارد آرشیو می‌شود.',
        accentLabel: 'یهو مال تو میشه',
        targetProductId: 'yehoo-cord-jacket',
        gradientClass: 'from-[#592827] via-[#6a3231] to-[#773b3a]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی محدود',
    coverImage: hoodiePatchworkImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-2-1',
        headline: 'هودی تکه‌دوزی کرم و شرابی',
        caption: 'دوخت نامتقارن با رنگ‌های اصلی برند؛ سایز XL این مدل نمونه به پایان رسیده است.',
        accentLabel: 'تولید محدود',
        targetProductId: 'yehoo-patch-hoodie',
        gradientClass: 'from-[#6a3231] via-[#743a38] to-[#592827]',
      },
    ],
  },
  {
    id: 'story-shirt',
    title: 'پیراهن راه‌راه',
    coverImage: shirtOversizedImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'راه‌راه وینتیج چهارفصل',
        caption: 'یک انتخاب سبک و آزاد برای استایل لایه‌لایه روی تیشرت یا زیر جلیقه بافت.',
        accentLabel: 'آیتم تک‌نسخه',
        targetProductId: 'yehoo-stripe-shirt',
        gradientClass: 'from-[#6a3231] via-[#5b2a29] to-[#4d2221]',
      },
    ],
  },
  {
    id: 'story-pants',
    title: 'شلوار واید',
    coverImage: pantsWidelegImg,
    slides: [
      {
        id: 'st-4-1',
        headline: 'کارپنتر ذغالی سنگ‌شور',
        caption: 'فرم آزاد، دوخت مقاوم کرم و مناسب ست‌شدن با همه بالاپوش‌های کژوال یهو.',
        accentLabel: 'کژوال روزمره',
        targetProductId: 'yehoo-carpenter-pants',
        gradientClass: 'from-[#5e2b2a] via-[#6a3231] to-[#522423]',
      },
    ],
  },
  {
    id: 'story-tote',
    title: 'کیف چهل‌تکه',
    coverImage: toteKnitwearImg,
    badge: 'دست‌دوز',
    slides: [
      {
        id: 'st-5-1',
        headline: 'کیف کراس‌بادی دست‌دوز کتان',
        caption: 'دوخت هندسی روی جیب زرشکی که به هر استایل ساده حس خاص بودن می‌بخشد.',
        accentLabel: 'اکسسوری',
        targetProductId: 'yehoo-quilted-tote',
        gradientClass: 'from-[#6a3231] via-[#7b3d3b] to-[#592827]',
      },
    ],
  },
  {
    id: 'story-vest',
    title: 'جلیقه بافت',
    coverImage: knitVestSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'بافت درشت جو دوسر',
        caption: 'نوار زرشکی دور یقه و لبه پایین برای ترکیب‌های متفاوت پاییزی.',
        accentLabel: 'لایه‌پوشی',
        targetProductId: 'yehoo-knit-vest',
        gradientClass: 'from-[#6a3231] via-[#5e2b2a] to-[#4f2423]',
      },
    ],
  },
  {
    id: 'story-archive',
    title: 'آرشیو فروش',
    coverImage: denimVestSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'جلیقه جین دوخت برجسته',
        caption: 'نمونه‌ای از قطعات تک‌نسخه فروخته‌شده که برای نمایش شفافیت آرشیو باقی می‌ماند.',
        accentLabel: 'فروخته‌شده',
        targetProductId: 'yehoo-denim-gilet',
        gradientClass: 'from-[#222931] via-[#374452] to-[#1b2128]',
      },
    ],
  },
  {
    id: 'story-beanie',
    title: 'کلاه بافت',
    coverImage: ribBeanieSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'واچ‌کپ کوتاه با لیبل یهو',
        caption: 'در دو رنگ پایه زرشکی تیره و کرم استخوانی با تیراژ محدود.',
        accentLabel: 'اکسسوری',
        targetProductId: 'yehoo-rib-beanie',
        gradientClass: 'from-[#6a3231] via-[#743a38] to-[#592827]',
      },
    ],
  },
];
