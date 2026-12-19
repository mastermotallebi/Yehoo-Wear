import type { CategoryId } from './categories';

import jacketBurgundyImg from '../assets/images/yehoo_jacket_burgundy_1797690262990.jpg';
import hoodiePatchworkImg from '../assets/images/yehoo_hoodie_patchwork_1797690263023.jpg';
import shirtOversizedImg from '../assets/images/yehoo_shirt_oversized_1797690260591.jpg';
import pantsWidelegImg from '../assets/images/yehoo_pants_wideleg_1797690261052.jpg';
import toteKnitwearImg from '../assets/images/yehoo_tote_knitwear_1797690264276.jpg';
import knitVestSvg from '../assets/images/yehoo_knit_vest.svg';
import denimVestSvg from '../assets/images/yehoo_denim_vest.svg';
import stripeScarfSvg from '../assets/images/yehoo_stripe_scarf.svg';
import ribBeanieSvg from '../assets/images/yehoo_rib_beanie.svg';
import checkOvershirtSvg from '../assets/images/yehoo_check_overshirt.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  collectionTag: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  isOneOfAKind?: boolean;
  editionNote: string;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'yehoo-cord-jacket',
    title: 'کت کوتاه مخمل کبریتی یهو مدل زرشکی',
    collectionTag: 'آیتم تک‌نسخه · ۰۱',
    brandName: 'Yehoo Wear',
    categoryId: 'outerwear',
    categoryLabel: 'کت و اورشرت',
    image: jacketBurgundyImg,
    gallery: [jacketBurgundyImg],
    hasVariants: false,
    isOneOfAKind: true,
    editionNote: 'تک‌نسخه (۱ از ۱) — پس از فروش، آرشیو می‌شود',
    isSpecialOffer: true,
    specialBadge: 'تک‌نسخه',
    bestSellerRank: 1,
    shortDescription:
      'کت باکسی کوتاه از مخمل کبریتی درشت با دوخت برجسته کرم و دکمه‌های برنجی مات — فقط یک نسخه از این کار موجود است.',
    fullDescription:
      'این کت مخمل کبریتی نمونه یکی از قطعات تک‌نسخه فروشگاه یهو (Yehoo Wear) است که برای ساخت استایل‌های لایه‌لایه و جسورانه طراحی شده است. توجه کنید که مشخصات، ابعاد و قیمت در این پیش‌نمایش نمایشی هستند و هدف آن نشان دادن تجربه خرید یک لباس غیرتکراری است.',
    variants: [
      {
        id: 'cord-burgundy-l',
        label: 'زرشکی تیره · سایز L آزاد',
        colorName: 'زرشکی تیره',
        colorHex: '#6a3231',
        optionGroupLabel: 'سایز (تک‌نسخه)',
        optionValue: 'L آزاد · عرض سینه ۵۸ سانت',
        price: 2850000,
        stock: 1,
        image: jacketBurgundyImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'مخمل کبریتی پنبه‌ای ضخیم با دوخت کرم' },
      { label: 'تن‌خور و فرم', value: 'باکسی و کوتاه (Cropped Boxy Fit)' },
      { label: 'ابعاد تقریبی', value: 'عرض سینه ۵۸ · قد از سرشانه ۶۰ سانتی‌متر' },
      { label: 'نوع عرضه', value: 'تک‌نسخه (۱ از ۱) · غیرقابل شارژ مجدد' },
      { label: 'پیشنهاد نگهداری', value: 'شست‌وشو با آب سرد و به‌صورت پشت‌ورو' },
    ],
    faqs: [
      {
        question: 'اگر این کت فروخته شود دوباره شارژ می‌شود؟',
        answer: 'خیر؛ در کانسپت یهو، آیتم‌های تک‌نسخه پس از ثبت سفارش به وضعیت «فروخته‌شده» تغییر می‌کنند و دقیقاً همین مدل تکرار نمی‌شود.',
      },
      {
        question: 'آیا تن‌خور این کت آزاد است؟',
        answer: 'بله، الگوی باکسی این مدل نمونه طوری در نظر گرفته شده که به‌راحتی روی هودی یا پیراهن‌های اورسایز قرار بگیرد.',
      },
    ],
  },
  {
    id: 'yehoo-patch-hoodie',
    title: 'هودی اورسایز تکه‌دوزی یهو رنگ کرم و شرابی',
    collectionTag: 'تولید محدود · سری دوم',
    brandName: 'Yehoo Wear',
    categoryId: 'tops',
    categoryLabel: 'هودی و پیراهن',
    image: hoodiePatchworkImg,
    gallery: [hoodiePatchworkImg],
    hasVariants: true,
    editionNote: 'تولید محدود — تنها چند عدد در هر سایز',
    isSpecialOffer: true,
    specialBadge: 'محدود',
    bestSellerRank: 2,
    shortDescription:
      'هودی دورس ضخیم با پنل‌های نامتقارن کرم، طوسی اوتمیل و شرابی عمیق و کلاه دوتیکه.',
    fullDescription:
      'طراحی پنل‌بندی اریب این هودی نمونه باعث می‌شود حتی در ساده‌ترین ترکیب روزمره با شلوار واید، یک استایل متفاوت بسازید. در این صفحه می‌توانید موجودی دقیق هر سایز را به‌صورت جداگانه بررسی کنید.',
    variants: [
      {
        id: 'hoodie-m',
        label: 'کرم و شرابی · سایز M',
        colorName: 'کرم و شرابی',
        colorHex: '#6a3231',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'M · عرض سینه ۶۰ سانت',
        price: 1980000,
        stock: 2,
        image: hoodiePatchworkImg,
      },
      {
        id: 'hoodie-l',
        label: 'کرم و شرابی · سایز L',
        colorName: 'کرم و شرابی',
        colorHex: '#6a3231',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'L · عرض سینه ۶۴ سانت',
        price: 1980000,
        stock: 1,
        image: hoodiePatchworkImg,
      },
      {
        id: 'hoodie-xl',
        label: 'کرم و شرابی · سایز XL',
        colorName: 'کرم و شرابی',
        colorHex: '#6a3231',
        optionGroupLabel: 'سایز لباس',
        optionValue: 'XL · عرض سینه ۶۸ سانت',
        price: 1980000,
        stock: 0,
        image: hoodiePatchworkImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'دورس سه‌نخ پنبه با ضخامت متوسط رو به گرم' },
      { label: 'تن‌خور', value: 'اورسایز با سرشانه افتاده' },
      { label: 'جزئیات طراحی', value: 'برش پنل اریب، جیب کانگورویی دورنگ و بند بافته‌شده' },
      { label: 'رنگ‌بندی', value: 'کرم استخوانی / جو دوسر / شرابی عمیق' },
      { label: 'وضعیت موجودی', value: 'نمایش دقیق موجودی به تفکیک هر سایز' },
    ],
    faqs: [
      {
        question: 'سایز XL دوباره موجود می‌شود؟',
        answer: 'مدل‌های تولید محدود یهو معمولاً تنها در تیراژ کوچک عرضه می‌شوند و در صورت اتمام یک سایز، وضعیت آن به‌صورت شفاف «فروخته‌شده» ثبت می‌شود.',
      },
    ],
  },
  {
    id: 'yehoo-stripe-shirt',
    title: 'پیراهن راه‌راه وینتیج یهو مدل دوجیب آزاد',
    collectionTag: 'آیتم تک‌نسخه · ۰۲',
    brandName: 'Yehoo Wear',
    categoryId: 'tops',
    categoryLabel: 'هودی و پیراهن',
    image: shirtOversizedImg,
    gallery: [shirtOversizedImg],
    hasVariants: false,
    isOneOfAKind: true,
    editionNote: 'تک‌نسخه (۱ از ۱) — مناسب استایل چهارفصل',
    isSpecialOffer: true,
    specialBadge: 'تک‌نسخه',
    bestSellerRank: 3,
    shortDescription:
      'پیراهن نخی راه‌راه با ترکیب رنگ زرشکی، زیتونی و عاجی با یقه دکمه‌دار و دو جیب سینه.',
    fullDescription:
      'پیراهن راه‌راه وینتیج یک قطعه کلیدی برای لایه‌پوشی روی تیشرت سفید یا زیر جلیقه بافت است. رنگ طبیعی خطوط و بافت نخی آن، بدون شلوغی اضافه، حس جسورانه و خلاقانه به استایل کژوال می‌دهد.',
    variants: [
      {
        id: 'shirt-stripe-free',
        label: 'چندرنگ وینتیج · فری‌سایز M–L',
        colorName: 'راه‌راه زرشکی و زیتونی',
        colorHex: '#7d8a7a',
        optionGroupLabel: 'سایز (تک‌نسخه)',
        optionValue: 'فری‌سایز · مناسب M تا L',
        price: 1290000,
        stock: 1,
        image: shirtOversizedImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان نخی سبک و تنفس‌پذیر' },
      { label: 'تن‌خور', value: 'آزاد (Relaxed Fit)' },
      { label: 'ابعاد تقریبی', value: 'عرض سینه ۵۹ · قد پیراهن ۷۴ سانتی‌متر' },
      { label: 'طرح و رنگ', value: 'راه‌راه عمودی زرشکی، سبز مریم‌گلی و کرم' },
    ],
    faqs: [
      {
        question: 'آیا این پیراهن تک‌سایز است؟',
        answer: 'بله، این آیتم نمونه به‌صورت تک‌نسخه عرضه شده و برای تناسب بهتر، ابعاد عرض سینه و قد لباس در جدول مشخصات درج شده است.',
      },
    ],
  },
  {
    id: 'yehoo-carpenter-pants',
    title: 'شلوار واید کارپنتر یهو رنگ ذغالی شسته‌شده',
    collectionTag: 'موجودی محدود',
    brandName: 'Yehoo Wear',
    categoryId: 'bottoms',
    categoryLabel: 'شلوار آزاد',
    image: pantsWidelegImg,
    gallery: [pantsWidelegImg],
    hasVariants: true,
    editionNote: 'تیراژ محدود — دوخت کنتراست کرم',
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'شلوار پاچه‌آزاد کتان سنگین با بند کاربردی جانبی و دوخت‌های برجسته مقاوم.',
    fullDescription:
      'الگوی واید کارپنتر یکی از پایه‌های اصلی استایل خیابانی و راحت یهو است. پارچه شسته‌شده قهوه‌ای-ذغالی به‌راحتی با هودی‌های کرم، پیراهن‌های راه‌راه و کت مخمل ست می‌شود.',
    variants: [
      {
        id: 'pants-32',
        label: 'ذغالی شسته · سایز ۳۲',
        colorName: 'ذغالی قهوه‌ای',
        colorHex: '#433c39',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۲ · قد ۱۰۴ سانت',
        price: 1750000,
        stock: 1,
        image: pantsWidelegImg,
      },
      {
        id: 'pants-34',
        label: 'ذغالی شسته · سایز ۳۴',
        colorName: 'ذغالی قهوه‌ای',
        colorHex: '#433c39',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۴ · قد ۱۰۶ سانت',
        price: 1750000,
        stock: 2,
        image: pantsWidelegImg,
      },
      {
        id: 'pants-36',
        label: 'ذغالی شسته · سایز ۳۶',
        colorName: 'ذغالی قهوه‌ای',
        colorHex: '#433c39',
        optionGroupLabel: 'سایز کمر',
        optionValue: 'سایز ۳۶ · قد ۱۰۷ سانت',
        price: 1750000,
        stock: 0,
        image: pantsWidelegImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'کتان تویل سنگین سنگ‌شور شده' },
      { label: 'تن‌خور', value: 'راسته و واید (Wide Carpenter Fit)' },
      { label: 'جزئیات', value: 'جیب ابزار بغل پا و دوخت دوتایی کرم' },
      { label: 'راهنمای سایز', value: 'اندازه‌گیری دور کمر و مقایسه با شلوار روزمره' },
    ],
    faqs: [
      {
        question: 'آیا پارچه پس از شست‌وشو آبرفت دارد؟',
        answer: 'در توضیحات نمونه، این مدل دارای شست‌وشوی اولیه کارگاهی در نظر گرفته شده است؛ با این حال شست‌وشو با آب سرد توصیه می‌شود.',
      },
    ],
  },
  {
    id: 'yehoo-quilted-tote',
    title: 'کیف کراس‌بادی چهل‌تکه یهو مدل کتان لایی',
    collectionTag: 'دست‌دوز · تک‌نسخه',
    brandName: 'Yehoo Wear',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: toteKnitwearImg,
    gallery: [toteKnitwearImg],
    hasVariants: false,
    isOneOfAKind: true,
    editionNote: 'دست‌دوز تک‌نسخه (۱ از ۱)',
    isSpecialOffer: true,
    specialBadge: 'تک‌نسخه',
    bestSellerRank: 5,
    shortDescription:
      'کیف روزمره سبک از پارچه کتان لایی‌دوزی‌شده با جیب بیرونی چهل‌تکه زرشکی و بند پهن قابل تنظیم.',
    fullDescription:
      'دوخت هندسی روی جیب زرشکی این کیف باعث می‌شود هیچ دو کیف دست‌دوز کاملاً شبیه هم نباشند. فضای داخلی آن برای دفترچه، بطری کوچک و وسایل روزمره کافی و سبک است.',
    variants: [
      {
        id: 'tote-cream-wine',
        label: 'کرم و زرشکی · تک‌نسخه',
        colorName: 'کرم و زرشکی',
        colorHex: '#f0ece1',
        optionGroupLabel: 'مدل و ابعاد',
        optionValue: '۳۴×۳۰ سانت · بند پهن',
        price: 980000,
        stock: 1,
        image: toteKnitwearImg,
      },
    ],
    specs: [
      { label: 'جنس بدنه (نمونه)', value: 'کتان خام لایی‌دوزی‌شده با یراق برنجی' },
      { label: 'ابعاد تقریبی', value: 'ارتفاع ۳۰ · عرض ۳۴ · عمق ۸ سانتی‌متر' },
      { label: 'نوع بند', value: 'بند دوشی پهن زرشکی قابل تنظیم' },
      { label: 'بسته‌شدن', value: 'زیپ فلزی بالایی به همراه جیب بیرونی' },
    ],
    faqs: [],
  },
  {
    id: 'yehoo-knit-vest',
    title: 'جلیقه بافت درشت یهو رنگ جو دوسر با یقه هفت',
    collectionTag: 'آیتم تک‌نسخه · ۰۳',
    brandName: 'Yehoo Wear',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و لایه‌پوشی',
    image: knitVestSvg,
    gallery: [knitVestSvg],
    hasVariants: false,
    isOneOfAKind: true,
    editionNote: 'تک‌نسخه (۱ از ۱) — مناسب لایه‌پوشی روی پیراهن',
    bestSellerRank: 6,
    shortDescription:
      'جلیقه بافتنی با نوارهای زرشکی روی یقه، آستین و کمر در رنگ گرم جو دوسر.',
    fullDescription:
      'جلیقه بافت یک انتخاب هوشمندانه برای تبدیل پیراهن‌های ساده به یک ترکیب خلاقانه و پاییزی است. در این پیش‌نمایش تصویر این محصول با تصویرسازی اختصاصی یهو نمایش داده شده است.',
    variants: [
      {
        id: 'vest-oat-free',
        label: 'جو دوسر و زرشکی · تک‌سایز',
        colorName: 'جو دوسر',
        colorHex: '#e3dacb',
        optionGroupLabel: 'سایز (تک‌نسخه)',
        optionValue: 'فری‌سایز آزاد · قد ۶۴ سانت',
        price: 1120000,
        stock: 1,
        image: knitVestSvg,
      },
    ],
    specs: [
      { label: 'جنس کاموا (نمونه)', value: 'ترکیب اکریلیک لطیف و نخ پنبه' },
      { label: 'تن‌خور', value: 'آزاد روی پیراهن یا تیشرت' },
      { label: 'جزئیات رنگی', value: 'کشباف زرشکی دور یقه و حاشیه پایین' },
    ],
    faqs: [],
  },
  {
    id: 'yehoo-denim-gilet',
    title: 'جلیقه جین شسته‌شده یهو با دوخت کرم برجسته',
    collectionTag: 'آرشیو فروخته‌شده',
    brandName: 'Yehoo Wear',
    categoryId: 'outerwear',
    categoryLabel: 'کت و اورشرت',
    image: denimVestSvg,
    gallery: [denimVestSvg],
    hasVariants: false,
    isOneOfAKind: true,
    editionNote: 'فروخته‌شده — تنها برای نمایش در آرشیو تک‌نسخه‌ها',
    bestSellerRank: 7,
    shortDescription:
      'نمونه نمایشی یک آیتم تک‌نسخه فروخته‌شده برای نشان دادن مدیریت موجودی در فروشگاه یهو.',
    fullDescription:
      'این جلیقه جین با دوخت برجسته کرم و دکمه‌های برنجی به‌عنوان نمونه آرشیو «فروخته‌شده» در پیش‌نمایش قرار دارد تا مشخص شود پس از خرید تنها نسخه موجود، دکمه خرید به‌درستی غیرفعال و وضعیت محصول شفاف نمایش داده می‌شود.',
    variants: [
      {
        id: 'gilet-denim-l',
        label: 'جین دودی · سایز L (فروخته‌شده)',
        colorName: 'جین آبی دودی',
        colorHex: '#3b4958',
        optionGroupLabel: 'سایز (تک‌نسخه)',
        optionValue: 'L · عرض سینه ۵۶ سانت',
        price: 1480000,
        stock: 0,
        image: denimVestSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'جین سنگین دوازده اونس شسته‌شده' },
      { label: 'جزئیات', value: 'دوخت کنتراست کرم و دو جیب دردار سینه' },
      { label: 'وضعیت آرشیو', value: 'فروخته‌شده · شارژ مجدد ندارد' },
    ],
    faqs: [
      {
        question: 'چرا این محصول در فهرست فروشگاه نمایش داده می‌شود؟',
        answer: 'برای حفظ شفافیت در کانسپت تک‌نسخه یهو، مدل‌های فروخته‌شده با برچسب روشن «فروخته‌شده» در آرشیو باقی می‌مانند تا سبک کارهای برند دیده شود.',
      },
    ],
  },
  {
    id: 'yehoo-mohair-scarf',
    title: 'شال گردن بافت راه‌راه یهو پاییزی',
    collectionTag: 'موجودی محدود',
    brandName: 'Yehoo Wear',
    categoryId: 'knitwear',
    categoryLabel: 'بافت و لایه‌پوشی',
    image: stripeScarfSvg,
    gallery: [stripeScarfSvg],
    hasVariants: true,
    editionNote: 'موجودی محدود — ریشه‌دار و لطیف',
    isSpecialOffer: true,
    bestSellerRank: 8,
    shortDescription:
      'شال بافت بلند با خطوط رنگی پالت یهو؛ مناسب کامل‌کردن استایل‌های کژوال پاییز و زمستان.',
    fullDescription:
      'این شال گردن با الهام از پالت رنگی اصلی یهو (زرشکی، کرم استخوانی، سبز تیره و خاکی گرم) طراحی شده تا به ساده‌ترین کاپشن یا کت شما گرما و هویت بدهد.',
    variants: [
      {
        id: 'scarf-burgundy',
        label: 'زرشکی و کرم',
        colorName: 'زرشکی و کرم',
        colorHex: '#6a3231',
        optionGroupLabel: 'ترکیب رنگ',
        optionValue: 'راه‌راه زرشکی و عاجی · ۲۱۰ سانت',
        price: 680000,
        stock: 2,
        image: stripeScarfSvg,
      },
      {
        id: 'scarf-olive',
        label: 'زیتونی و کرم',
        colorName: 'زیتونی تیره و کرم',
        colorHex: '#465c50',
        optionGroupLabel: 'ترکیب رنگ',
        optionValue: 'راه‌راه زیتونی و عاجی · ۲۱۰ سانت',
        price: 680000,
        stock: 0,
        image: stripeScarfSvg,
      },
    ],
    specs: [
      { label: 'ابعاد تقریبی', value: 'طول ۲۱۰ · عرض ۳۲ سانتی‌متر' },
      { label: 'جزئیات', value: 'بافت پُرزدار نرم همراه با لیبل بافته‌شده' },
      { label: 'نگهداری', value: 'شست‌وشوی دستی ملایم و خشک‌کردن روی سطح صاف' },
    ],
    faqs: [],
  },
  {
    id: 'yehoo-rib-beanie',
    title: 'کلاه بافت کوتاه (واچ‌کپ) یهو با لیبل پارچه‌ای',
    collectionTag: 'تولید محدود',
    brandName: 'Yehoo Wear',
    categoryId: 'accessories',
    categoryLabel: 'کیف و اکسسوری',
    image: ribBeanieSvg,
    gallery: [ribBeanieSvg],
    hasVariants: true,
    editionNote: 'تیراژ محدود در دو رنگ پایه برند',
    bestSellerRank: 9,
    shortDescription:
      'کلاه بافت راه‌راه‌برجسته کوتاه با لبه تاشو و برچسب بافته‌شده یهو در دو رنگ زرشکی و کرم.',
    fullDescription:
      'یک اکسسوری ساده اما باهویت برای روزهای خنک که دقیقاً در رنگ‌های اصلی برند یهو آماده شده است.',
    variants: [
      {
        id: 'beanie-wine',
        label: 'زرشکی تیره',
        colorName: 'زرشکی تیره',
        colorHex: '#6a3231',
        optionGroupLabel: 'رنگ‌بندی',
        optionValue: 'فری‌سایز کشسان · زرشکی',
        price: 490000,
        stock: 3,
        image: ribBeanieSvg,
      },
      {
        id: 'beanie-cream',
        label: 'کرم استخوانی',
        colorName: 'کرم استخوانی',
        colorHex: '#e8e0cf',
        optionGroupLabel: 'رنگ‌بندی',
        optionValue: 'فری‌سایز کشسان · کرم',
        price: 490000,
        stock: 1,
        image: ribBeanieSvg,
      },
    ],
    specs: [
      { label: 'جنس بافت (نمونه)', value: 'کشباف ضخیم نرم و ضدحساسیت' },
      { label: 'مدل', value: 'کوتاه (Fisherman / Watch Cap)' },
      { label: 'سایز', value: 'تک‌سایز کشسان مناسب دور سر ۵۴ تا ۶۰ سانت' },
    ],
    faqs: [],
  },
  {
    id: 'yehoo-check-overshirt',
    title: 'اورشرت چهارخانه ضخیم یهو آرشیو وینتیج',
    collectionTag: 'آرشیو فروخته‌شده',
    brandName: 'Yehoo Wear',
    categoryId: 'outerwear',
    categoryLabel: 'کت و اورشرت',
    image: checkOvershirtSvg,
    gallery: [checkOvershirtSvg],
    hasVariants: false,
    isOneOfAKind: true,
    editionNote: 'فروخته‌شده — تک‌نسخه آرشیو',
    shortDescription:
      'اورشرت فلانل سنگین با طرح چهارخانه قهوه‌ای و زرشکی — فروخته‌شده در پیش‌نمایش.',
    fullDescription:
      'یک نمونه دیگر از نمایش وضعیت «فروخته‌شده» برای لباس‌های تک‌نسخه آرشیو در فروشگاه یهو که به مخاطب کمک می‌کند ماهیت کمیاب و غیرتکراری کالکشن را حس کند.',
    variants: [
      {
        id: 'overshirt-plaid-xl',
        label: 'چهارخانه زرشکی و قهوه‌ای · XL (فروخته‌شده)',
        colorName: 'چهارخانه قهوه‌ای و زرشکی',
        colorHex: '#463733',
        optionGroupLabel: 'سایز (تک‌نسخه)',
        optionValue: 'XL آزاد · عرض سینه ۶۵ سانت',
        price: 1890000,
        stock: 0,
        image: checkOvershirtSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه (نمونه)', value: 'فلانل ضخیم پنبه‌ای گرم' },
      { label: 'تن‌خور', value: 'آزاد مناسب روی هودی' },
      { label: 'وضعیت نسخه', value: 'فروخته‌شده (آرشیو تک‌نسخه)' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
