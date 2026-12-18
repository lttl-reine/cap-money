import { AppIcon, IconName } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { hexToAlpha } from '@/utils/color';
import { ComponentRef, useRef } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Category } from '../types/category.type';
import { LayoutRect } from './category-action-menu';

type CategoryRowProps = {
    category: Category;
    onOpenMenu: (category: Category, anchor: LayoutRect) => void;
};

export function CategoryRow({ category, onOpenMenu }: CategoryRowProps) {
    const { theme } = useTheme();
    const menuButtonRef = useRef<ComponentRef<typeof View>>(null);

    const handleOpenMenu = () => {
        menuButtonRef.current?.measureInWindow((x, y, width, height) => {
            onOpenMenu(category, { x, y, width, height });
        });
    };

    return (
        <View className="flex-row items-center py-3">
            {/* Category icon */}
            <View
                className="w-11 h-11 rounded-xl items-center justify-center"
                style={{ backgroundColor: hexToAlpha(category.colorHex) }}
            >
                <AppIcon
                    name={category.icon as IconName}
                    size={22}
                    color={category.colorHex || theme.textMuted}
                />
            </View>

            {/* Category name */}
            <Text
                className="flex-1 ml-3 font-medium"
                style={{ color: theme.text }}
            >
                {category.name}
            </Text>

            {/* Menu button */}
            <View ref={menuButtonRef} collapsable={false}>
                <Pressable
                    onPress={handleOpenMenu}
                    className="w-9 h-9 items-center justify-center rounded-lg"
                >
                    <AppIcon name="more" size={19} color={theme.textMuted} />
                </Pressable>
            </View>
        </View>
    );
}