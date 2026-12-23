import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppIcon, IconName } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { hexToAlpha } from '@/utils/color';
import { ComponentRef, useRef, useState } from 'react';
import {
    FlatList,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from 'react-native';

export type DropdownItem = {
    id: string;
    label: string;
    icon?: IconName;
    color?: string;
};

type SelectDropdownProps = {
    items: DropdownItem[];
    value?: string;
    onChange: (item: DropdownItem) => void;
    disabled?: boolean;
};

type Anchor = { x: number; y: number; width: number; height: number };

const MENU_MAX_HEIGHT = 280;
const MENU_MIN_WIDTH = 180;
const GAP = 6;
const SCREEN_MARGIN = 12;

export const SelectDropdown = ({
    items,
    value,
    onChange,
    disabled = false,
}: SelectDropdownProps) => {
    const { theme } = useTheme();
    const insets = useSafeAreaInsets();
    const { width: windowWidth, height: windowHeight } = useWindowDimensions();

    const triggerRef = useRef<ComponentRef<typeof Pressable>>(null);
    const [visible, setVisible] = useState(false);
    const [anchor, setAnchor] = useState<Anchor | null>(null);

    const selectedItem = items.find(item => item.id === value) ?? items[0];
    const isDisabled = disabled || items.length === 0;

    const handleOpen = () => {
        // Đo vị trí nút bấm trên màn hình để đặt menu ngay bên dưới
        triggerRef.current?.measureInWindow((x, y, width, height) => {
            setAnchor({ x, y, width, height });
            setVisible(true);
        });
    };

    const handleClose = () => setVisible(false);

    const handleSelect = (item: DropdownItem) => {
        onChange(item);
        setVisible(false);
    };

    // Tính vị trí menu: mở xuống dưới, nếu không đủ chỗ thì mở lên trên
    const getMenuPosition = () => {
        if (!anchor) return {};

        const menuWidth = Math.max(anchor.width, MENU_MIN_WIDTH);
        const left = Math.max(
            SCREEN_MARGIN,
            Math.min(anchor.x, windowWidth - menuWidth - SCREEN_MARGIN),
        );

        const spaceBelow = Math.max(0, windowHeight - insets.bottom - (anchor.y + anchor.height) - SCREEN_MARGIN - GAP);
        const spaceAbove = Math.max(0, anchor.y - insets.top - SCREEN_MARGIN - GAP);
        const openUp = spaceBelow < MENU_MAX_HEIGHT && spaceAbove > spaceBelow;

        return openUp
            ? {
                left,
                minWidth: menuWidth,
                bottom: windowHeight - anchor.y + GAP,
                maxHeight: Math.min(MENU_MAX_HEIGHT, spaceAbove),
            }
            : {
                left,
                minWidth: menuWidth,
                top: anchor.y + anchor.height + GAP,
                maxHeight: Math.min(MENU_MAX_HEIGHT, spaceBelow),
            };
    };

    return (
        <>
            <Pressable
                ref={triggerRef}
                collapsable={false}
                disabled={isDisabled}
                onPress={handleOpen}
                className="flex-row items-center gap-3 rounded-3xl p-2 self-start"
                style={{
                    backgroundColor: selectedItem?.color
                        ? hexToAlpha(selectedItem.color)
                        : theme.surface,
                    opacity: isDisabled ? 0.5 : 1,
                }}
            >
                <View className="flex-row items-center gap-2">
                    {selectedItem?.icon && (
                        <AppIcon
                            name={selectedItem.icon}
                            size={20}
                            color={selectedItem.color ?? theme.text}
                        />
                    )}

                    <Text
                        numberOfLines={1}
                        style={{ color: selectedItem?.color ?? theme.text }}
                        className="font-medium"
                    >
                        {selectedItem?.label ?? ''}
                    </Text>
                </View>

                {/* Mũi tên lật lên khi menu đang mở */}
                <View style={{ transform: [{ rotate: visible ? '180deg' : '0deg' }] }}>
                    <AppIcon
                        name="chevDown"
                        size={18}
                        color={selectedItem?.color ?? theme.textMuted}
                    />
                </View>
            </Pressable>

            {/*
              Modal chỉ dùng làm lớp nổi trong suốt (không có hộp thoại ở giữa),
              để menu không bị cắt bởi view cha có overflow-hidden
              và vẫn nhận được cú chạm trên Android.
            */}
            <Modal
                visible={visible}
                transparent
                animationType="fade"
                statusBarTranslucent
                onRequestClose={handleClose}
            >
                {/* Chạm ra ngoài để đóng */}
                <Pressable style={StyleSheet.absoluteFill} onPress={handleClose} />

                <View
                    className="absolute rounded-2xl p-2"
                    style={[
                        {
                            backgroundColor: theme.surface,
                            borderWidth: 1,
                            borderColor: theme.surfaceStrong,
                            elevation: 8,
                            shadowColor: '#000',
                            shadowOpacity: 0.2,
                            shadowRadius: 8,
                            shadowOffset: { width: 0, height: 4 },
                        },
                        getMenuPosition(),
                    ]}
                >
                    <FlatList
                        data={items}
                        keyExtractor={item => item.id}
                        keyboardShouldPersistTaps="handled"
                        showsVerticalScrollIndicator={false}
                        renderItem={({ item }) => {
                            const isSelected = item.id === selectedItem?.id;

                            return (
                                <Pressable
                                    onPress={() => handleSelect(item)}
                                    className="flex-row items-center gap-3 rounded-xl p-3"
                                    style={{
                                        backgroundColor: isSelected
                                            ? theme.primarySoft
                                            : 'transparent',
                                    }}
                                >
                                    {item.icon && (
                                        <AppIcon
                                            name={item.icon}
                                            size={22}
                                            color={item.color ?? theme.text}
                                        />
                                    )}

                                    <Text
                                        className="flex-1 font-medium"
                                        style={{ color: theme.text }}
                                    >
                                        {item.label}
                                    </Text>

                                    {isSelected && (
                                        <AppIcon
                                            name="check"
                                            size={18}
                                            color={theme.primary}
                                        />
                                    )}
                                </Pressable>
                            );
                        }}
                    />
                </View>
            </Modal>
        </>
    );
};