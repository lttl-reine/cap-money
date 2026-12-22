
import { colors } from '@/theme/colors';

import {
    Activity,
    Armchair,
    ArrowLeftRight,
    AtSign,
    Award,
    Baby,
    Bandage,
    Banknote,
    Bike,
    BookOpen,
    Briefcase,
    BusFront,
    Calendar,
    Camera,
    CarFront,
    ChartNoAxesColumn,
    ChartPie,
    Check,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    CircleDollarSign,
    Clock,
    Coffee,
    CreditCard,
    Drama,
    Dumbbell,
    Ellipsis,
    Eye,
    EyeOff,
    FileSpreadsheet,
    Film,
    Flame,
    FlaskConical,
    Flower2,
    GalleryHorizontalEnd,
    Gift,
    GraduationCap,
    Grid,
    GripVertical,
    HandHeart,
    Heart,
    HeartPulse,
    HelpCircle,
    Home,
    Image,
    Info,
    Landmark,
    Languages,
    Laptop,
    Leaf,
    Lightbulb,
    Link,
    ListOrdered,
    Lock,
    Mail,
    MapPin,
    Minus,
    MoveDownLeft,
    MoveUpRight,
    Music,
    Palette,
    PawPrint,
    Pencil,
    PiggyBank,
    Pin,
    Plane,
    Plus,
    ReceiptText,
    Repeat,
    Search,
    Settings,
    Shirt,
    ShoppingBag,
    ShoppingCart,
    SlidersHorizontal,
    Smartphone,
    Sofa,
    Sparkles,
    Sprout,
    Star,
    Sun,
    Tag,
    TrainFront,
    Trash,
    TvMinimalPlay,
    Shapes, Globe, CircleHelp,
    Users,
    UsersRound,
    Utensils,
    Wallet,
    WalletCards,
    Wrench,
    X,
    Folder,
    Gamepad2
} from 'lucide-react-native';

// =====================================
// Icon registry
// =====================================

export const Icons = {
    // General UI
    mail: Mail,
    lock: Lock,
    eye: Eye,
    eyeSlash: EyeOff,
    check: Check,
    at: AtSign,
    users: Users,
    shapes: Shapes,
    globe: Globe,
    folder: Folder,
    palette: Palette,
    helpCircle: CircleHelp,
    user: Users,
    search: Search,
    plus: Plus,
    x: X,
    pencil: Pencil,
    trash: Trash,
    info: Info,
    setting: Settings,
    link: Link,
    share: ArrowLeftRight,
    more: Ellipsis,
    gripVertical: GripVertical,
    chevLeft: ChevronLeft,
    chevRight: ChevronRight,
    chevDown: ChevronDown,
    gallery: GalleryHorizontalEnd,
    upRight: MoveUpRight,
    downLeft: MoveDownLeft,
    fileSpreadsheet: FileSpreadsheet,
    arrowLeftRight: ArrowLeftRight,
    pin: Pin,
    minus: Minus,


    // Navigation
    home: Home,
    chartPie: ChartPie,
    chartNoAxes: ChartNoAxesColumn,
    listOrder: ListOrdered,
    grid: Grid,

    // Finance
    wallet: Wallet,
    walletCard: WalletCards,
    bank: Landmark,
    bankNote: Banknote,
    creditCard: CreditCard,
    piggyBank: PiggyBank,
    receipt: ReceiptText,
    dollarSign: CircleDollarSign,
    repeat: Repeat,

    // Food & drink
    food: Utensils,
    coffee: Coffee,

    // Shopping
    cart: ShoppingCart,
    shoppingBag: ShoppingBag,
    gift: Gift,
    clothing: Shirt,
    tag: Tag,

    // Transportation
    busFront: BusFront,
    car: CarFront,
    bike: Bike,
    train: TrainFront,
    plane: Plane,

    // Education & work
    education: BookOpen,
    graduationCap: GraduationCap,
    briefcase: Briefcase,
    laptop: Laptop,
    languages: Languages,
    calculator: FlaskConical,

    // Health & fitness
    health: HeartPulse,
    heart: Heart,
    firstAid: Bandage,
    medicine: Activity,
    dumbbell: Dumbbell,

    // Entertainment & lifestyle
    entertainment: TvMinimalPlay,
    film: Film,
    music: Music,
    game: Gamepad2,
    award: Award,
    star: Star,
    drama: Drama,

    // Home & family
    family: UsersRound,
    baby: Baby,
    homeLiving: Sofa,
    furniture: Armchair,
    cleaning: Sparkles,
    flower: Flower2,
    garden: Sprout,
    pet: PawPrint,

    // Personal & other
    beauty: Palette,
    lightbulb: Lightbulb,
    sun: Sun,
    flame: Flame,
    mapPin: MapPin,
    calendar: Calendar,
    clock: Clock,
    camera: Camera,
    image: Image,
    leaf: Leaf,
    wrench: Wrench,
    handHeart: HandHeart,
    phone: Smartphone,
    slidersHorizontal: SlidersHorizontal
} as const;

export type IconName = keyof typeof Icons;

export const isValidIcon = (icon: string): icon is IconName => {
    return Object.prototype.hasOwnProperty.call(Icons, icon);
};

type IconProps = {
    name: IconName;
    color?: string;
    size?: number;
    fill?: string;
};

export function AppIcon({
    name,
    color,
    size = 20,
    fill = 'none',
}: IconProps) {
    const Icon = Icons[name] ?? HelpCircle;

    return (
        <Icon
            size={size}
            color={color ?? colors.dark.text}
            fill={fill}
        />
    );
}

export function normalizeIconName(iconName: string): string {
    return iconName.trim().toLowerCase();
}