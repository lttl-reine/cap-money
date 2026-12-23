import { useLanguage } from '@/language';
import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    View,
    useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Category } from '../types/category.type';

export type LayoutRect = {
    x: number;
    y: number;
    width: number;
    height: number;
};

type CategoryActionMenuProps = {
    category: Category | null;
    anchor: LayoutRect | null;
    onClose: () => void;
    onDismiss?: () => void;
    onEdit: (category: Category) => void;
    onDelete: (category: Category) => void;
};

const MENU_WIDTH = 144;
const MENU_EDGE_PADDING = 12;
const MENU_GAP = 6;

/**
 * Window-level Modal action menu anchored to a category row's trigger button.
 * Using Modal isolates touches from the underlying ScrollView and fixed footer.
 */
export function CategoryActionMenu({
    category,
    anchor,
    onClose,
    onDismiss,
    onEdit,
    onDelete,
}: CategoryActionMenuProps) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const { width: windowWidth, height: windowHeight } = useWindowDimensions();
    const insets = useSafeAreaInsets();

    const visible = Boolean(category && anchor);
    const estimatedMenuHeight = category?.isSystem ? 52 : 96;

    const right = anchor
        ? Math.max(
            MENU_EDGE_PADDING,
            windowWidth - (anchor.x + anchor.width),
        )
        : MENU_EDGE_PADDING;

    const minTop = insets.top + MENU_EDGE_PADDING;
    const maxTop = Math.max(
        minTop,
        windowHeight - insets.bottom - estimatedMenuHeight - MENU_EDGE_PADDING,
    );

    let top = minTop;
    if (anchor) {
        const spaceBelow =
            windowHeight - insets.bottom - (anchor.y + anchor.height + MENU_GAP);
        const shouldOpenUp =
            spaceBelow < estimatedMenuHeight + MENU_EDGE_PADDING &&
            anchor.y - insets.top > estimatedMenuHeight + MENU_GAP;

        const rawTop = shouldOpenUp
            ? anchor.y - estimatedMenuHeight - MENU_GAP
            : anchor.y + anchor.height + MENU_GAP;
        top = Math.min(Math.max(minTop, rawTop), maxTop);
    }

    return (
        <Modal
            visible={visible}
            transparent
            animationType="none"
            statusBarTranslucent
            onRequestClose={onClose}
            onDismiss={onDismiss}
        >
            <View className="flex-1">
                <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />

                {category && (
                    <View
                        className="rounded-xl border p-1"
                        style={{
                            position: 'absolute',
                            top,
                            right,
                            width: MENU_WIDTH,
                            backgroundColor: theme.surface,
                            borderColor: theme.border,
                            elevation: 16,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 4 },
                            shadowOpacity: 0.15,
                            shadowRadius: 8,
                        }}
                    >
                        <Pressable
                            onPress={() => onEdit(category)}
                            className="flex-row items-center gap-3 px-3 py-2.5 rounded-lg"
                        >
                            <AppIcon name="pencil" size={17} color={theme.text} />
                            <Text style={{ color: theme.text }}>{t("Edit")}</Text>
                        </Pressable>

                        {!category.isSystem && (
                            <Pressable
                                onPress={() => onDelete(category)}
                                className="flex-row items-center gap-3 px-3 py-2.5 rounded-lg"
                            >
                                <AppIcon
                                    name="trash"
                                    size={17}
                                    color={theme.danger}
                                />
                                <Text style={{ color: theme.danger }}>{t("Delete")}</Text>
                            </Pressable>
                        )}
                    </View>
                )}
            </View>
        </Modal>
    );
}
