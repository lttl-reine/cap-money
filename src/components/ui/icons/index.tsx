import { colors } from "@/theme/colors";
import {
    AtSign,
    ChartPie,
    Check,
    ChevronLeft,
    ChevronRight,
    Eye,
    EyeOff,
    Flame,
    GalleryHorizontalEnd,
    Home,
    Landmark,
    Lock,
    Mail,
    MoveDownLeft,
    MoveUpRight,
    Search,
    ShoppingCart,
    User,
    Wallet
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
    chartPie: ChartPie
}

export type IconName = keyof typeof Icons;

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