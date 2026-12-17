import { colors } from "@/theme/colors";
import {
    ArrowLeftRight,
    AtSign,
    Camera,
    ChartNoAxesColumn,
    ChartPie,
    Check,
    ChevronLeft,
    ChevronRight,
    CreditCard,
    Eye,
    EyeOff,
    FileSpreadsheet,
    Flame,
    GalleryHorizontalEnd,
    Gift,
    GripVertical,
    Home,
    Image,
    Landmark,
    ListOrdered,
    Lock,
    Mail,
    MoveDownLeft,
    MoveUpRight,
    Pencil,
    PiggyBank,
    Pin,
    Plus,
    ReceiptText,
    Search,
    ShoppingCart,
    Trash,
    User,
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
    trash: Trash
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