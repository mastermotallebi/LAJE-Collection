import type { CategoryId } from './categories';

import toteImg from '../assets/images/bag_structured_tote_1796807241733.jpg';
import crossbodyNavyImg from '../assets/images/bag_crossbody_navy_1796807243082.jpg';
import eveningClutchImg from '../assets/images/bag_evening_clutch_1796807243760.jpg';
import hoboCamelImg from '../assets/images/bag_hobo_camel_1796807245233.jpg';
import miniSaddleImg from '../assets/images/bag_mini_saddle_1796807244551.jpg';
import minimalBackpackSvg from '../assets/images/bag_minimal_backpack.svg';
import baguetteShoulderSvg from '../assets/images/bag_quilted_shoulder.svg';
import bucketMinimalSvg from '../assets/images/bag_bucket_minimal.svg';
import walletCardholderSvg from '../assets/images/bag_cardholder_wallet.svg';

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
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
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
    id: 'laje-tote-noa',
    title: 'کیف دستی و توت‌بگ مینیمال لاژه مدل نوآ',
    englishModel: 'LAJE Noa Structured Tote',
    brandName: 'LAJE Collection',
    categoryId: 'handbag',
    categoryLabel: 'کیف دستی و توت‌بگ',
    image: toteImg,
    gallery: [toteImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'کالکشن ویژه',
    bestSellerRank: 1,
    shortDescription:
      'کیف دستی ساختارمند با دسته‌های استوانه‌ای خوش‌دست، خطوط تمیز و فضای کافی برای وسایل روزمره و تبلت.',
    fullDescription:
      'مدل نمونه نوآ (Noa) با الهام از طراحی‌های مینیمال شهری برای خانم‌هایی آماده شده که به دنبال کیفی ایستاده، مرتب و هماهنگ با استایل رسمی و روزمره هستند. بدنه فرم‌دار همراه با جیب زیپ‌دار داخلی، نظم وسایل ضروری را در طول روز حفظ می‌کند. (مشخصات و قیمت این کالا به‌صورت نمونه جهت پیش‌نمایش درج شده‌اند.)',
    variants: [
      {
        id: 'noa-ivory-std',
        label: 'کرم عاجی · سایز متوسط',
        colorName: 'کرم عاجی',
        colorHex: '#e7dec8',
        optionGroupLabel: 'سایز و نوع بند',
        optionValue: 'متوسط (۳۲×۲۵ سم) + بند بلند دوشی',
        price: 2480000,
        originalPrice: 2850000,
        stock: 8,
        image: toteImg,
      },
      {
        id: 'noa-navy-std',
        label: 'سرمه‌ای شب · سایز متوسط',
        colorName: 'سرمه‌ای شب',
        colorHex: '#16265c',
        optionGroupLabel: 'سایز و نوع بند',
        optionValue: 'متوسط (۳۲×۲۵ سم) + بند بلند دوشی',
        price: 2480000,
        originalPrice: 2850000,
        stock: 5,
        image: toteImg,
      },
      {
        id: 'noa-espresso-lg',
        label: 'قهوه‌ای اسپرسو · سایز بزرگ',
        colorName: 'قهوه‌ای اسپرسو',
        colorHex: '#4b3629',
        optionGroupLabel: 'سایز و نوع بند',
        optionValue: 'بزرگ (۳۸×۲۸ سم) مناسب لپ‌تاپ ۱۳ اینچ',
        price: 2790000,
        stock: 0,
        image: toteImg,
      },
    ],
    specs: [
      { label: 'سبک طراحی', value: 'مینیمال ساختارمند · مناسب استایل روزمره و اداری' },
      { label: 'جنس رویه (نمونه)', value: 'چرم صنعتی درجه‌یک با بافت دانه ریز مات' },
      { label: 'آستر و نظم‌دهی', value: 'آستر کتان تیره با دو محفظه مجزا و یک جیب زیپ‌دار' },
      { label: 'نوع بسته شدن', value: 'قفل مگنتی مخفی و زیپ میانی' },
      { label: 'بند همراه', value: 'دسته دستی ثابت + بند دوشی قابل تنظیم و جداشدنی' },
    ],
    faqs: [
      {
        question: 'آیا این مدل فضای کافی برای تبلت یا دفترچه A5 دارد؟',
        answer: 'در ابعاد نمونه سایز متوسط (۳۲×۲۵ سانتی‌متر)، تبلت تا ۱۱ اینچ، کیف پول، موبایل و لوازم ضروری به‌راحتی جا می‌گیرند.',
      },
      {
        question: 'نحوه تمیز کردن سطح کیف به چه صورت است؟',
        answer: 'برای نگهداری بهتر از دستمال میکروفایبر خشک یا کمی مرطوب استفاده کنید و کیف را دور از رطوبت مستقیم نگه دارید.',
      },
    ],
  },
  {
    id: 'laje-crossbody-nava',
    title: 'کیف کراس‌بادی و دوشی لاژه مدل ناوا با قفل مات',
    englishModel: 'LAJE Nava Box Crossbody',
    brandName: 'LAJE Collection',
    categoryId: 'shoulder',
    categoryLabel: 'کیف دوشی و کراس‌بادی',
    image: crossbodyNavyImg,
    gallery: [crossbodyNavyImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 2,
    shortDescription:
      'کیف کراس‌بادی مکعبی به رنگ سرمه‌ای امضای برند با قفل فلزی برس‌خورده و بند بلند قابل تنظیم.',
    fullDescription:
      'مدل نمونه ناوا (Nava) یکی از محبوب‌ترین فرم‌های کژوال و شیک برای استفاده روزانه است. قفل مینیمال روی درپوش جلو و لبه‌های ظریف دوردوزی‌شده، جلوه‌ای مدرن و ماندگار به استایل‌های مونوکروم و کلاسیک می‌بخشد. (اطلاعات و موجودی این محصول به‌عنوان داده نمونه نمایشی است.)',
    variants: [
      {
        id: 'nava-navy-std',
        label: 'سرمه‌ای کلاسیک · قفل نقره‌ای مات',
        colorName: 'سرمه‌ای کلاسیک',
        colorHex: '#16265c',
        optionGroupLabel: 'ابعاد و جزئیات',
        optionValue: '۲۲×۱۶×۷ سم · بند قابل تنظیم ۵ حالته',
        price: 1950000,
        originalPrice: 2290000,
        stock: 11,
        image: crossbodyNavyImg,
      },
      {
        id: 'nava-black-std',
        label: 'مشکی ذغالی · قفل نقره‌ای مات',
        colorName: 'مشکی ذغالی',
        colorHex: '#1f232e',
        optionGroupLabel: 'ابعاد و جزئیات',
        optionValue: '۲۲×۱۶×۷ سم · بند قابل تنظیم ۵ حالته',
        price: 1950000,
        stock: 6,
        image: crossbodyNavyImg,
      },
    ],
    specs: [
      { label: 'سبک استایل', value: 'مینیمال مدرن · مناسب کژوال و قرارهای روزمره' },
      { label: 'ابعاد تقریبی', value: '۲۲ × ۱۶ × ۷ سانتی‌متر' },
      { label: 'یراق و قفل', value: 'قفل فلزی برس‌خورده ضدزنگ رنگ نقره‌ای مات' },
      { label: 'وزن تقریبی', value: '۴۳۰ گرم (سبک برای استفاده طولانی)' },
    ],
    faqs: [
      {
        question: 'آیا بند کیف هم به‌صورت دوشی و هم کراس‌بادی تنظیم می‌شود؟',
        answer: 'بله، سگک پنج‌حالته بند اجازه می‌دهد طول آن را متناسب با استایل دوشی کوتاه یا کراس‌بادی تنظیم کنید.',
      },
    ],
  },
  {
    id: 'laje-clutch-sadaf',
    title: 'کیف مجلسی و کلاچ زنجیردار لاژه مدل صدف',
    englishModel: 'LAJE Sadaf Evening Clutch',
    brandName: 'LAJE Collection',
    categoryId: 'evening',
    categoryLabel: 'کیف مجلسی و کلاچ',
    image: eveningClutchImg,
    gallery: [eveningClutchImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 3,
    shortDescription:
      'کلاچ مجلسی با فرم پاکتی ظریف، قفل هندسی طلایی و زنجیر ظریف قابل جدا شدن.',
    fullDescription:
      'مدل نمونه صدف (Sadaf) برای تکمیل استایل‌های مجلسی، مهمانی‌های شبانه و مراسم رسمی طراحی شده است. این کیف هم به‌صورت دستی (کلاچ) و هم با زنجیر ظریف روی شانه قابل استفاده است. (داده‌ها و مشخصات محصول نمونه هستند.)',
    variants: [
      {
        id: 'sadaf-champagne',
        label: 'صدفی شامپاینی · زنجیر طلایی',
        colorName: 'صدفی شامپاینی',
        colorHex: '#e3d5c0',
        optionGroupLabel: 'مدل استفاده',
        optionValue: 'دستی + زنجیر ۱۲۰ سانتی‌متری جداشدنی',
        price: 1780000,
        originalPrice: 2100000,
        stock: 9,
        image: eveningClutchImg,
      },
      {
        id: 'sadaf-obsidian',
        label: 'مشکی شب · زنجیر طلایی',
        colorName: 'مشکی شب',
        colorHex: '#181a24',
        optionGroupLabel: 'مدل استفاده',
        optionValue: 'دستی + زنجیر ۱۲۰ سانتی‌متری جداشدنی',
        price: 1780000,
        stock: 4,
        image: eveningClutchImg,
      },
    ],
    specs: [
      { label: 'کاربری اصلی', value: 'مجلسی، مهمانی و استایل رسمی شب' },
      { label: 'ابعاد تقریبی', value: '۲۴ × ۱۳ × ۵ سانتی‌متر' },
      { label: 'جنس رویه (نمونه)', value: 'بافت لطیف مرواریدی با درخشش ملایم' },
      { label: 'زنجیر همراه', value: 'زنجیر فلزی ظریف با قلاب مخفی داخلی' },
    ],
    faqs: [
      {
        question: 'آیا گوشی موبایل و وسایل آرایشی کوچک در این کلاچ جا می‌شوند؟',
        answer: 'بله، طراحی پاکتی ۲۴ سانتی‌متری فضای استاندارد برای موبایل، کارت بانکی، کلید و رژلب دارد.',
      },
    ],
  },
  {
    id: 'laje-hobo-rozh',
    title: 'کیف دوشی هلالی کژوال لاژه مدل روژ',
    englishModel: 'LAJE Rozh Crescent Hobo',
    brandName: 'LAJE Collection',
    categoryId: 'shoulder',
    categoryLabel: 'کیف دوشی و کراس‌بادی',
    image: hoboCamelImg,
    gallery: [hoboCamelImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'کیف هلالی نرم و منعطف با بافت سنگریزه‌ای، زیپ روان و بند پهن راحت روی شانه.',
    fullDescription:
      'مدل نمونه روژ (Rozh) با انحنای طبیعی و بافت گرم کاراملی، انتخابی ایده‌آل برای استایل‌های پاییزی، بهاری و کژوال روزانه است. بند پهن و انعطاف‌پذیر آن فشار را روی شانه توزیع می‌کند. (مشخصات محصول نمونه است.)',
    variants: [
      {
        id: 'rozh-camel',
        label: 'شتری کاراملی · بند شانه',
        colorName: 'شتری کاراملی',
        colorHex: '#a5693d',
        optionGroupLabel: 'سایز و بند',
        optionValue: '۲۷×۱۹×۸ سم · بند هلالی پهن',
        price: 2150000,
        originalPrice: 2450000,
        stock: 13,
        image: hoboCamelImg,
      },
      {
        id: 'rozh-navy',
        label: 'سرمه‌ای دودی · بند شانه',
        colorName: 'سرمه‌ای دودی',
        colorHex: '#24345c',
        optionGroupLabel: 'سایز و بند',
        optionValue: '۲۷×۱۹×۸ سم · بند هلالی پهن',
        price: 2150000,
        stock: 7,
        image: hoboCamelImg,
      },
    ],
    specs: [
      { label: 'سبک طراحی', value: 'هلالی کژوال (Crescent Hobo)' },
      { label: 'جنس رویه (نمونه)', value: 'چرم مصنوعی منعطف با بافت پبل لطیف' },
      { label: 'نوع بسته شدن', value: 'زیپ فلزی تمام‌طول با سرزیپ چرمی' },
      { label: 'فضای داخلی', value: 'تک محفظه جادار + جیب دیواری زیپ‌دار' },
    ],
    faqs: [
      {
        question: 'آیا روی مانتو و پالتو بدون سر خوردن قرار می‌گیرد؟',
        answer: 'فرم هلالی و پهنای مناسب بند باعث می‌شود کیف به‌خوبی زیر بغل و روی شانه ثابت بماند.',
      },
    ],
  },
  {
    id: 'laje-saddle-mina',
    title: 'کیف مینی سدل دسته‌دار لاژه مدل مینا',
    englishModel: 'LAJE Mina Mini Saddle',
    brandName: 'LAJE Collection',
    categoryId: 'casual',
    categoryLabel: 'مینی‌بگ و کوله روزمره',
    image: miniSaddleImg,
    gallery: [miniSaddleImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 5,
    shortDescription:
      'مینی‌بگ شیک و دخترانه با دسته بالایی ظریف، درپوش هندسی و بند بلند کراس‌بادی.',
    fullDescription:
      'مدل نمونه مینا (Mina) ترکیبی از خطوط منحنی و زاویه‌دار است که هم به‌عنوان کیف دستی کوچک در مهمانی‌های دوستانه و هم با بند بلند در استایل‌های خیابانی استفاده می‌شود. (اطلاعات و موجودی نمونه هستند.)',
    variants: [
      {
        id: 'mina-taupe',
        label: 'بژ طوسی · یراق طلایی ملایم',
        colorName: 'بژ طوسی',
        colorHex: '#b4a898',
        optionGroupLabel: 'کاربری بند',
        optionValue: 'دسته دستی + بند بلند جداشدنی (۱۹×۱۵ سم)',
        price: 1690000,
        originalPrice: 1920000,
        stock: 10,
        image: miniSaddleImg,
      },
      {
        id: 'mina-olive',
        label: 'زیتونی سنگی · یراق طلایی ملایم',
        colorName: 'زیتونی سنگی',
        colorHex: '#5f6755',
        optionGroupLabel: 'کاربری بند',
        optionValue: 'دسته دستی + بند بلند جداشدنی (۱۹×۱۵ سم)',
        price: 1690000,
        stock: 5,
        image: miniSaddleImg,
      },
    ],
    specs: [
      { label: 'دسته کاربردی', value: 'مینی‌بگ دوکاره (دستی و کراس‌بادی)' },
      { label: 'ابعاد تقریبی', value: '۱۹ × ۱۵ × ۶.۵ سانتی‌متر' },
      { label: 'نوع قفل', value: 'قفل فشاری فلزی روی درپوش' },
      { label: 'تناسب استایل', value: 'دخترانه، نیمه‌رسمی و کژوال شیک' },
    ],
    faqs: [
      {
        question: 'آیا بند بلند این مینی‌بگ جدا می‌شود؟',
        answer: 'بله، هر دو سر بند بلند دارای قلاب چرخان است و در استایل دستی می‌توان آن را کاملاً جدا کرد.',
      },
    ],
  },
  {
    id: 'laje-backpack-ava',
    title: 'کوله‌پشتی مینیمال دخترانه لاژه مدل آوا',
    englishModel: 'LAJE Ava Minimal Backpack',
    brandName: 'LAJE Collection',
    categoryId: 'casual',
    categoryLabel: 'مینی‌بگ و کوله روزمره',
    image: minimalBackpackSvg,
    gallery: [minimalBackpackSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'کوله‌پشتی سبک و منظم با درپوش ساده، جیب جلویی کاربردی و تناسب با استایل دانشگاهی و روزمره.',
    fullDescription:
      'مدل نمونه آوا (Ava) برای روزهای پرمشغله شهری و دانشگاهی طراحی شده است تا در عین داشتن فضای مناسب، ظاهر مینیمال و شیک استایل زنانه را حفظ کند. (مشخصات و قیمت نمونه هستند.)',
    variants: [
      {
        id: 'ava-navy',
        label: 'سرمه‌ای لاژه · سایز استاندارد',
        colorName: 'سرمه‌ای لاژه',
        colorHex: '#16265c',
        optionGroupLabel: 'ابعاد کوله',
        optionValue: '۳۳×۲۵×۱۱ سم · مناسب جزوه و تبلت',
        price: 2290000,
        originalPrice: 2590000,
        stock: 9,
        image: minimalBackpackSvg,
      },
      {
        id: 'ava-stone',
        label: 'کرم سنگی · سایز استاندارد',
        colorName: 'کرم سنگی',
        colorHex: '#dcd5c7',
        optionGroupLabel: 'ابعاد کوله',
        optionValue: '۳۳×۲۵×۱۱ سم · مناسب جزوه و تبلت',
        price: 2290000,
        stock: 4,
        image: minimalBackpackSvg,
      },
    ],
    specs: [
      { label: 'کاربری', value: 'دانشگاهی، روزمره و سفرهای سبک' },
      { label: 'ابعاد تقریبی', value: '۳۳ × ۲۵ × ۱۱ سانتی‌متر' },
      { label: 'تعداد جیب', value: '۱ جیب اصلی، ۱ جیب جلویی و ۱ جیب مخفی پشتی' },
    ],
    faqs: [
      {
        question: 'آیا بندهای کوله قابلیت تنظیم ارتفاع دارند؟',
        answer: 'بله، بندهای شانه‌ای نرم با سگک فلزی به‌راحتی تنظیم می‌شوند.',
      },
    ],
  },
  {
    id: 'laje-baguette-darya',
    title: 'کیف دوشی باگت مدرن لاژه مدل دریا با دوخت ظریف',
    englishModel: 'LAJE Darya Baguette Bag',
    brandName: 'LAJE Collection',
    categoryId: 'shoulder',
    categoryLabel: 'کیف دوشی و کراس‌بادی',
    image: baguetteShoulderSvg,
    gallery: [baguetteShoulderSvg],
    hasVariants: false,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'کیف باگت زیربغلی با دوخت لوزی ملایم، رنگ روشن خنثی و قفل سرمه‌ای متمایز.',
    fullDescription:
      'مدل نمونه دریا (Darya) فرم کلاسیک کیف‌های باگت را با جزئیات مینیمال و ترکیب رنگی کرم و سرمه‌ای ترکیب می‌کند تا به‌سادگی با مانتو، کت و شومیز ست شود.',
    variants: [
      {
        id: 'darya-ivory-navy',
        label: 'عاجی با بند سرمه‌ای',
        colorName: 'عاجی و سرمه‌ای',
        colorHex: '#ede7da',
        optionGroupLabel: 'سایز مدل',
        optionValue: '۲۵×۱۳×۶ سم · بند دوشی کوتاه',
        price: 1590000,
        originalPrice: 1850000,
        stock: 15,
        image: baguetteShoulderSvg,
      },
    ],
    specs: [
      { label: 'فرم بدنه', value: 'باگت زیربغلی (Shoulder Baguette)' },
      { label: 'ابعاد تقریبی', value: '۲۵ × ۱۳ × ۶ سانتی‌متر' },
      { label: 'نوع بسته شدن', value: 'درپوش مگنتی مخفی' },
    ],
    faqs: [
      {
        question: 'آیا این مدل برای استایل نیمه‌رسمی هم مناسب است؟',
        answer: 'بله، خطوط ظریف و ترکیب رنگ خنثی آن هم برای کژوال شیک و هم مهمانی‌های عصرگاهی کاربرد دارد.',
      },
    ],
  },
  {
    id: 'laje-bucket-noor',
    title: 'کیف باکت بندکشی کژوال لاژه مدل نور',
    englishModel: 'LAJE Noor Drawstring Bucket',
    brandName: 'LAJE Collection',
    categoryId: 'handbag',
    categoryLabel: 'کیف دستی و توت‌بگ',
    image: bucketMinimalSvg,
    gallery: [bucketMinimalSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'کیف استوانه‌ای با دهانه بندکشی، کفی تقویت‌شده و رنگ خنثی زیتونی مات.',
    fullDescription:
      'مدل نمونه نور (Noor) برای طرفداران کیف‌های متفاوت و خاص طراحی شده است. دهانه بندکشی دسترسی سریع به وسایل را ممکن می‌کند و کفی محکم مانع تغییر فرم کیف می‌شود.',
    variants: [
      {
        id: 'noor-sage',
        label: 'زیتونی دودی مات',
        colorName: 'زیتونی دودی',
        colorHex: '#50594a',
        optionGroupLabel: 'ابعاد مدل',
        optionValue: '۲۲×۲۰×۱۴ سم · دستی و دوشی',
        price: 1890000,
        stock: 8,
        image: bucketMinimalSvg,
      },
    ],
    specs: [
      { label: 'فرم بدنه', value: 'باکت ایستاده با کفی تقویت‌شده' },
      { label: 'نوع بسته شدن', value: 'بندکشی روان + قفل مگنتی داخلی' },
      { label: 'وزن تقریبی', value: '۳۹۰ گرم' },
    ],
    faqs: [],
  },
  {
    id: 'laje-wallet-setareh',
    title: 'کیف پول و جاکارتی پاکتی لاژه مدل ستاره',
    englishModel: 'LAJE Setareh Slim Wallet',
    brandName: 'LAJE Collection',
    categoryId: 'accessories',
    categoryLabel: 'کیف پول و جاکارتی',
    image: walletCardholderSvg,
    gallery: [walletCardholderSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'کیف پول تخت و سبک با ۶ جای کارت و محفظه اسکناس مناسب مینی‌بگ‌ها و کلاچ.',
    fullDescription:
      'مدل نمونه ستاره (Setareh) به‌طور ویژه با ابعاد جمع‌وجور طراحی شده تا درون مینی‌بگ‌ها و کیف‌های مجلسی به‌راحتی قرار بگیرد و ست کاملی با رنگ‌های اصلی کلکسیون بسازد.',
    variants: [
      {
        id: 'setareh-navy',
        label: 'سرمه‌ای امضای برند',
        colorName: 'سرمه‌ای امضای برند',
        colorHex: '#16265c',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۶ جای کارت + جای اسکناس تاشده',
        price: 680000,
        originalPrice: 790000,
        stock: 20,
        image: walletCardholderSvg,
      },
      {
        id: 'setareh-camel',
        label: 'کاراملی گرم',
        colorName: 'کاراملی گرم',
        colorHex: '#a5693d',
        optionGroupLabel: 'ظرفیت',
        optionValue: '۶ جای کارت + جای اسکناس تاشده',
        price: 680000,
        stock: 14,
        image: walletCardholderSvg,
      },
    ],
    specs: [
      { label: 'ابعاد تقریبی', value: '۱۱.۵ × ۹ × ۱.۵ سانتی‌متر' },
      { label: 'بسته‌شدن', value: 'دکمه پرسی فلزی مینیمال' },
      { label: 'مناسبت', value: 'قابل قرارگیری در مینی‌بگ، کراس‌بادی و کلاچ' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
