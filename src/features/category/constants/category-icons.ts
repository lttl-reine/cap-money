import type { IconName } from '@/components/ui/icons';

export const CATEGORY_ICONS = [
    // Food & Drink
    'food',
    'coffee',

    // Shopping
    'cart',
    'shoppingBag',
    'gift',
    'clothing',
    'tag',

    // Transportation
    'busFront',
    'car',
    'bike',
    'train',
    'plane',

    // Education & Work
    'education',
    'graduationCap',
    'briefcase',
    'laptop',
    'languages',
    'calculator',

    // Health & Fitness
    'health',
    'heart',
    'firstAid',
    'medicine',
    'dumbbell',

    // Entertainment & Lifestyle
    'entertainment',
    'film',
    'music',
    'game',
    'award',
    'star',

    // Home & Family
    'family',
    'baby',
    'homeLiving',
    'furniture',
    'cleaning',
    'flower',
    'garden',
    'pet',

    // Finance
    'wallet',
    'walletCard',
    'bank',
    'bankNote',
    'creditCard',
    'piggyBank',
    'receipt',
    'dollarSign',
    'repeat',

    // Personal & Others
    'beauty',
    'lightbulb',
    'sun',
    'flame',
    'mapPin',
    'calendar',
    'clock',
    'camera',
    'image',
    'leaf',
    'wrench',
    'handHeart',
] as const satisfies readonly IconName[];

export type CategoryIconName = (typeof CATEGORY_ICONS)[number];