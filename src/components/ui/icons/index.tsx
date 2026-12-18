import { colors } from "@/theme/colors";
import {
    ArrowLeftRight,
    AtSign,
    Award,
    Banknote,
    BookOpen,
    BusFront,
    Calendar,
    Camera,
    ChartNoAxesColumn,
    ChartPie,
    Check,
    ChevronLeft,
    ChevronRight,
    Coffee,
    CreditCard,
    DollarSign,
    Ellipsis,
    Eye,
    EyeOff,
    FileSpreadsheet,
    Flame,
    GalleryHorizontalEnd,
    Gift,
    Globe,
    Grid,
    GripVertical,
    HelpCircle,
    Home,
    Image,
    Info,
    Landmark,
    Link,
    ListOrdered,
    Lock,
    Mail,
    MoveDownLeft,
    MoveUpRight,
    Palette,
    Pencil,
    PiggyBank,
    Pin,
    Plus,
    ReceiptText,
    Repeat,
    ScanHeart,
    Search,
    Settings,
    Shapes,
    Share,
    ShoppingCart,
    Smartphone,
    Star,
    Sun,
    Trash,
    TvMinimalPlay,
    User,
    Users,
    Utensils,
    Wallet,
    WalletCards
} from "lucide-react-native";


export const Icons = {
    mail: Mail,
    lock: Lock,
    eye: Eye,
    eyeSlash: EyeOff,
    check: Check,
    at: AtSign,
    user: User,
    search: Search,
    cart: ShoppingCart,
    flame: Flame,
    bank: Landmark,
    wallet: Wallet,
    chevRight: ChevronRight,
    chevLeft: ChevronLeft,
    gallery: GalleryHorizontalEnd,
    downLeft: MoveDownLeft,
    upRight: MoveUpRight,
    home: Home,
    chartPie: ChartPie,
    listOrder: ListOrdered,
    chartNoAxes: ChartNoAxesColumn,
    camera: Camera,
    image: Image,
    receipt: ReceiptText,
    creditCard: CreditCard,
    walletCard: WalletCards,
    fileSpreadsheet: FileSpreadsheet,
    arrowLeftRight: ArrowLeftRight,
    piggyBank: PiggyBank,
    plus: Plus,
    gripVertical: GripVertical,
    pencil: Pencil,
    gift: Gift,
    pin: Pin,
    trash: Trash,
    calendar: Calendar,
    link: Link,
    award: Award,
    users: Users,
    share: Share,
    repeat: Repeat,
    grid: Grid,
    setting: Settings,
    globe: Globe,
    sun: Sun,
    palette: Palette,
    dollarSign: DollarSign,
    helpCircle: HelpCircle,
    star: Star,
    shapes: Shapes,
    // category icon
    busFront: BusFront,
    shoppingCart: ShoppingCart,
    bankNote: Banknote,
    more: Ellipsis,
    health: ScanHeart,
    food: Utensils,
    entertainment: TvMinimalPlay,
    education: BookOpen,
    coffee: Coffee,
    info: Info,
    smartphone: Smartphone,
    favourite: Star
}

export type IconName = keyof typeof Icons;

export const isValidIcon = (icon: string): icon is IconName => {
    return icon in Icons;
};

type IconProps = {
    name: IconName;
    color?: string;
    size?: number;
    fill?: string;
};

export function AppIcon({ name, color, size = 20, fill = "none" }: IconProps) {
    const Icon = Icons[name];

    return (
        <Icon
            size={size}
            color={color ?? colors.dark.text}
            fill={fill}
        />
    );
}