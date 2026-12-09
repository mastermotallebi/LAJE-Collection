import type { CategoryId } from './categories';

import heroLajeImg from '../assets/images/hero_laje_collection_1796807240864.jpg';
import toteImg from '../assets/images/bag_structured_tote_1796807241733.jpg';
import crossbodyNavyImg from '../assets/images/bag_crossbody_navy_1796807243082.jpg';
import eveningClutchImg from '../assets/images/bag_evening_clutch_1796807243760.jpg';
import hoboCamelImg from '../assets/images/bag_hobo_camel_1796807245233.jpg';
import miniSaddleImg from '../assets/images/bag_mini_saddle_1796807244551.jpg';
import minimalBackpackSvg from '../assets/images/bag_minimal_backpack.svg';
import walletCardholderSvg from '../assets/images/bag_cardholder_wallet.svg';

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

export interface StyleHighlightCard {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-signature',
    eyebrow: 'کالکشن منتخب لاژه',
    title: 'ظرافت مینیمال در هر قدم',
    subtitle:
      'کیف‌های زنانه و دخترانه با فرم‌های ماندگار، خطوط تمیز و رنگ‌های خنثی برای استایل روزمره و رسمی',
    ctaLabel: 'مشاهده توت‌بگ نوآ',
    targetProductId: 'laje-tote-noa',
    image: heroLajeImg,
    gradientBg: 'from-[#12182b] via-[#16265c] to-[#1e2d5e]',
  },
  {
    id: 'slide-crossbody',
    eyebrow: 'استایل شهری و کژوال',
    title: 'کراس‌بادی‌های کاربردی ناوا',
    subtitle:
      'رنگ سرمه‌ای امضای لاژه کالکشن همراه با بند قابل تنظیم برای قرارهای روزانه و پیاده‌روی شهری',
    ctaLabel: 'بررسی کیف ناوا',
    targetProductId: 'laje-crossbody-nava',
    image: crossbodyNavyImg,
    gradientBg: 'from-[#101628] via-[#182754] to-[#12182b]',
  },
  {
    id: 'slide-evening',
    eyebrow: 'درخشش آرام در مهمانی‌ها',
    title: 'کلکسیون کلاچ و کیف مجلسی',
    subtitle:
      'طراحی‌های ظریف زنجیردار با تناسب کامل برای استایل شب و مراسم خاص',
    ctaLabel: 'مشاهده کیف‌های مجلسی',
    targetCategory: 'evening',
    image: eveningClutchImg,
    gradientBg: 'from-[#161c2e] via-[#26345c] to-[#12182b]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-shoulder',
    tag: 'استایل روزمره',
    title: 'دوشی و کراس‌بادی',
    subtitle: 'سبک، مرتب و خوش‌فرم',
    categoryId: 'shoulder',
    image: crossbodyNavyImg,
    surfaceGradient: 'from-[#12182b] via-[#16265c] to-[#23387d]',
  },
  {
    id: 'quad-tote',
    tag: 'قرارهای کاری و شهری',
    title: 'کیف دستی و توت‌بگ',
    subtitle: 'ایستایی بالا و جادار',
    categoryId: 'handbag',
    image: toteImg,
    surfaceGradient: 'from-[#182036] via-[#223057] to-[#2b426b]',
  },
  {
    id: 'quad-evening',
    tag: 'مهمانی و استایل شب',
    title: 'کیف مجلسی و کلاچ',
    subtitle: 'ظریف و زنجیردار',
    categoryId: 'evening',
    image: eveningClutchImg,
    surfaceGradient: 'from-[#1d2233] via-[#2a3352] to-[#3a3548]',
  },
  {
    id: 'quad-casual',
    tag: 'استایل دخترانه',
    title: 'مینی‌بگ و کوله روزمره',
    subtitle: 'کم‌حجم، خاص و متفاوت',
    categoryId: 'casual',
    image: miniSaddleImg,
    surfaceGradient: 'from-[#151c2e] via-[#1f2b4d] to-[#2d3e5e]',
  },
];

export const COLLECTION_STYLES_ROW_1: StyleHighlightCard[] = [
  { id: 'st-min', name: 'مینیمال شهری', subtitle: 'خطوط ساده و فرم‌های ماندگار' },
  { id: 'st-daily', name: 'استایل روزمره', subtitle: 'راحت و کاربردی برای طول روز' },
  { id: 'st-casual', name: 'کژوال مدرن', subtitle: 'هماهنگ با پوشش‌های امروزی' },
  { id: 'st-formal', name: 'مجلسی و شب', subtitle: 'کلاچ‌های ظریف و زنجیردار' },
  { id: 'st-tote', name: 'توت‌بگ ساختارمند', subtitle: 'مناسب قرارهای کاری و دانشگاه' },
  { id: 'st-mini', name: 'مینی‌بگ دخترانه', subtitle: 'جمع‌وجور و چشم‌نواز' },
];

export const COLLECTION_STYLES_ROW_2: StyleHighlightCard[] = [
  { id: 'st-navy', name: 'سرمه‌ای امضا', subtitle: 'پالت اختصاصی لاژه کالکشن' },
  { id: 'st-neutral', name: 'رنگ‌های خنثی', subtitle: 'ست شدن آسان با هر استایل' },
  { id: 'st-cross', name: 'کراس‌بادی سبک', subtitle: 'بند قابل تنظیم برای حرکت آزاد' },
  { id: 'st-hobo', name: 'فرم هلالی نرم', subtitle: 'انحنای لطیف و دوشی راحت' },
  { id: 'st-stitch', name: 'دوخت تمیز و دقیق', subtitle: 'توجه به جزئیات لبه‌ها' },
  { id: 'st-wallet', name: 'ست کیف پول', subtitle: 'نظم‌دهی ظریف داخل کیف' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-shoulder',
    title: 'کیف‌های دوشی و هلالی کژوال',
    subtitle: 'طراحی‌های راحت و مدرن برای استفاده روزمره',
    categoryId: 'shoulder',
    image: hoboCamelImg,
  },
  {
    id: 'spot-casual-acc',
    title: 'مینی‌بگ، کوله و کیف پول ست',
    subtitle: 'انتخاب‌های دخترانه و سبک با هماهنگی رنگ',
    categoryId: 'casual',
    image: minimalBackpackSvg,
  },
];

export const MID_PROMO_IMAGE = walletCardholderSvg;
