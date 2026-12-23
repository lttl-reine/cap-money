import { ActivityIndicator, Pressable } from 'react-native';
import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { useUpdateBudget } from '../hooks/use-update-budget';
import type { Budget } from '../types/budget.type';

export function BudgetPin({ budget }: { budget: Budget }) {
    const { theme } = useTheme();
    const update = useUpdateBudget();
    const pinned = budget.isPinned === true;
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={(pinned ? 'Bỏ ghim ' : 'Ghim ') + budget.name}
            accessibilityState={{ selected: pinned, busy: update.isPending }}
            hitSlop={4}
            className="h-10 w-10 items-center justify-center rounded-full"
            style={{ backgroundColor: pinned ? theme.primarySoft : 'transparent' }}
            onPress={event => {
                event.stopPropagation();
                if (update.isPending) return;
                update.mutate({ id: budget.id, changes: { isPinned: !pinned } }, {
                    onError: () => alert('Không thể cập nhật ghim. Vui lòng thử lại.'),
                });
            }}
        >
            {update.isPending ? <ActivityIndicator size="small" color={theme.primary} /> :
                <AppIcon name="pin" color={pinned ? theme.primary : theme.textMuted} size={19} />}
        </Pressable>
    );
}
