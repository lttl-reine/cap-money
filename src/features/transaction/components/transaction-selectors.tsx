
import {
    DropdownItem,
    SelectDropdown,
} from '@/components/ui/select-dropdown';
import { View } from 'react-native';

type TransactionSelectorsProps = {
    categoryItems: DropdownItem[];
    accountItems: DropdownItem[];
    selectedCategoryId: string;
    selectedAccountId: string;
    onCategoryChange: (id: string) => void;
    onAccountChange: (id: string) => void;
};

export const TransactionSelectors = ({
    categoryItems,
    accountItems,
    selectedCategoryId,
    selectedAccountId,
    onCategoryChange,
    onAccountChange,
}: TransactionSelectorsProps) => {
    return (
        <View className="flex-row justify-center gap-5">
            <SelectDropdown
                items={categoryItems}
                value={selectedCategoryId}
                onChange={item => onCategoryChange(item.id)}
            />

            <SelectDropdown
                items={accountItems}
                value={selectedAccountId}
                onChange={item => onAccountChange(item.id)}
            />
        </View>
    );
};
