export type CategoryId =
  | 'all'
  | 'shoulder'
  | 'handbag'
  | 'evening'
  | 'casual'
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
    title: 'همه کیف‌ها',
    shortTitle: 'همه',
    description: 'نمایش تمام مدل‌های نمونه زنانه و دخترانه در لاژه کالکشن',
  },
  {
    id: 'shoulder',
    title: 'کیف دوشی و کراس‌بادی',
    shortTitle: 'دوشی',
    description: 'مدل‌های مینیمال و کاربردی با بند قابل تنظیم برای استایل روزمره و شهری',
  },
  {
    id: 'handbag',
    title: 'کیف دستی و توت‌بگ',
    shortTitle: 'دستی',
    description: 'کیف‌های فرم‌دار و جادار مناسب قرارهای کاری، دانشگاه و استفاده روزانه',
  },
  {
    id: 'evening',
    title: 'کیف مجلسی و کلاچ',
    shortTitle: 'مجلسی',
    description: 'طراحی‌های ظریف و زنجیردار برای مهمانی‌ها و استایل‌های رسمی',
  },
  {
    id: 'casual',
    title: 'مینی‌بگ و کوله روزمره',
    shortTitle: 'کژوال',
    description: 'مدل‌های سبک و دخترانه برای پیاده‌روی، کافه و استایل کژوال',
  },
  {
    id: 'accessories',
    title: 'کیف پول و جاکارتی',
    shortTitle: 'اکسسوری',
    description: 'کیف پول‌های مینیمال و جاکارتی‌های ست برای نظم‌دهی داخل کیف',
  },
];
