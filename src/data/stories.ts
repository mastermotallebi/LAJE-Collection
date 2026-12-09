import type { CategoryId } from './categories';

import toteImg from '../assets/images/bag_structured_tote_1796807241733.jpg';
import crossbodyNavyImg from '../assets/images/bag_crossbody_navy_1796807243082.jpg';
import eveningClutchImg from '../assets/images/bag_evening_clutch_1796807243760.jpg';
import hoboCamelImg from '../assets/images/bag_hobo_camel_1796807245233.jpg';
import miniSaddleImg from '../assets/images/bag_mini_saddle_1796807244551.jpg';
import minimalBackpackSvg from '../assets/images/bag_minimal_backpack.svg';
import baguetteShoulderSvg from '../assets/images/bag_quilted_shoulder.svg';
import walletCardholderSvg from '../assets/images/bag_cardholder_wallet.svg';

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
    id: 'story-tote',
    title: 'توت‌بگ نوآ',
    coverImage: toteImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'توت‌بگ ساختارمند مدل نوآ',
        caption: 'انتخابی مرتب و شیک برای استایل اداری، دانشگاهی و قرارهای کاری.',
        accentLabel: 'کالکشن جدید',
        targetProductId: 'laje-tote-noa',
        gradientClass: 'from-[#12182b] via-[#16265c] to-[#1b2b63]',
      },
      {
        id: 'st-1-2',
        headline: 'در رنگ‌های خنثی و سرمه‌ای امضای برند',
        caption: 'در صفحه محصول می‌توانید رنگ و سایز مورد نظر خود را بررسی کنید.',
        accentLabel: 'انتخاب تنوع',
        targetProductId: 'laje-tote-noa',
        gradientClass: 'from-[#16265c] via-[#1f3475] to-[#12182b]',
      },
    ],
  },
  {
    id: 'story-crossbody',
    title: 'کراس‌بادی',
    coverImage: crossbodyNavyImg,
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'سرمه‌ای کلاسیک با قفل نقره‌ای مات',
        caption: 'کیف ناوا با بند پنج‌حالته برای استایل‌های کژوال و شهری.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'laje-crossbody-nava',
        gradientClass: 'from-[#101628] via-[#16265c] to-[#1e2d5e]',
      },
    ],
  },
  {
    id: 'story-clutch',
    title: 'کلاچ مجلسی',
    coverImage: eveningClutchImg,
    slides: [
      {
        id: 'st-3-1',
        headline: 'درخشش ظریف در مهمانی‌های شب',
        caption: 'کلاچ مدل صدف با زنجیر ظریف جداشدنی و فرم پاکتی مدرن.',
        accentLabel: 'استایل مجلسی',
        targetProductId: 'laje-clutch-sadaf',
        gradientClass: 'from-[#1c2238] via-[#2b3454] to-[#12182b]',
      },
    ],
  },
  {
    id: 'story-hobo',
    title: 'هلالی کژوال',
    coverImage: hoboCamelImg,
    badge: 'جدید',
    slides: [
      {
        id: 'st-4-1',
        headline: 'کیف دوشی هلالی روژ به رنگ کاراملی',
        caption: 'نرم، سبک و هماهنگ با پالتو، ترنچ‌کت و استایل‌های روزانه.',
        accentLabel: 'پیشنهاد فصل',
        targetProductId: 'laje-hobo-rozh',
        gradientClass: 'from-[#182036] via-[#27365e] to-[#12182b]',
      },
    ],
  },
  {
    id: 'story-mini',
    title: 'مینی‌بگ مینا',
    coverImage: miniSaddleImg,
    slides: [
      {
        id: 'st-5-1',
        headline: 'مینی سدل دوکاره برای استایل دخترانه',
        caption: 'قابل استفاده با دسته بالایی یا بند بلند در قرارهای دوستانه.',
        accentLabel: 'مینی‌بگ خاص',
        targetProductId: 'laje-saddle-mina',
        gradientClass: 'from-[#151c2e] via-[#213059] to-[#12182b]',
      },
    ],
  },
  {
    id: 'story-baguette',
    title: 'باگت دریا',
    coverImage: baguetteShoulderSvg,
    slides: [
      {
        id: 'st-6-1',
        headline: 'فرم باگت کلاسیک با ترکیب عاجی و سرمه‌ای',
        caption: 'سبک و خوش‌فرم روی شانه با دوخت لوزی ملایم.',
        accentLabel: 'شیک و مدرن',
        targetProductId: 'laje-baguette-darya',
        gradientClass: 'from-[#141c33] via-[#1c2d63] to-[#12182b]',
      },
    ],
  },
  {
    id: 'story-backpack',
    title: 'کوله آوا',
    coverImage: minimalBackpackSvg,
    slides: [
      {
        id: 'st-7-1',
        headline: 'کوله‌پشتی مینیمال برای دانشگاه و شهر',
        caption: 'سبک، مرتب و بدون شلوغی اضافی در طراحی.',
        accentLabel: 'استایل روزانه',
        targetProductId: 'laje-backpack-ava',
        gradientClass: 'from-[#12182b] via-[#1e2f69] to-[#12182b]',
      },
    ],
  },
  {
    id: 'story-wallet',
    title: 'کیف پول ست',
    coverImage: walletCardholderSvg,
    slides: [
      {
        id: 'st-8-1',
        headline: 'جاکارتی و کیف پول تخت مدل ستاره',
        caption: 'ابعاد باریک مناسب قرارگیری در مینی‌بگ و کلاچ.',
        accentLabel: 'اکسسوری ست',
        targetProductId: 'laje-wallet-setareh',
        gradientClass: 'from-[#141b30] via-[#1b2c61] to-[#12182b]',
      },
    ],
  },
];
