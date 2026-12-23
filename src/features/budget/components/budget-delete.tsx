import { useLanguage } from '@/language';
import { ActivityIndicator, Alert, Platform, Pressable } from 'react-native';
import { AppIcon } from '@/components/ui/icons';
import { useTheme } from '@/theme/theme-provider';
import { useDeleteBudget } from '../hooks/use-delete-budget';
import type { Budget } from '../types/budget.type';

export function BudgetDelete({ budget }: { budget: Budget }) {
    const { t } = useLanguage();
    const { theme } = useTheme();
    const remove = useDeleteBudget();

    function confirmDelete() {
        const title = t('Delete “{name}”?', { name: budget.name });
        const message = t("This cannot be undone. Your transactions will be kept.");
        const submit = () => remove.mutate(budget.id, {
            onError: () => {
                const error = t("Could not delete this budget. Please try again.");
                if (Platform.OS === 'web') window.alert(error);
                else Alert.alert(t("Delete failed"), error);
            },
        });
        if (Platform.OS === 'web') {
            if (window.confirm(title + '\n' + message)) submit();
            return;
        }
        Alert.alert(title, message, [
            { text: t("Cancel"), style: 'cancel' },
            { text: t("Delete"), style: 'destructive', onPress: submit },
        ], { cancelable: true });
    }

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('Delete') + ' ' + budget.name}
            accessibilityState={{ busy: remove.isPending, disabled: remove.isPending }}
            className="h-10 w-10 items-center justify-center"
            onPress={event => {
                event.stopPropagation();
                if (!remove.isPending) confirmDelete();
            }}
        >
            {remove.isPending ? <ActivityIndicator size="small" color={theme.danger} /> :
                <AppIcon name="trash" color={theme.danger} size={18} />}
        </Pressable>
    );
}
