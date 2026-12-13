import Svg from 'react-native-svg';
import { brandIcons, type BrandIconName } from './brand-icons';

type BrandIconProps = {
    name: BrandIconName;
    size?: number;
    color?: string;
};

export function BrandIcon({ name, size = 24, color = '#000000', }: BrandIconProps) {
    const icon = brandIcons[name];

    const content = typeof icon === 'function'
        ? icon(color)
        : icon;

    return (
        <Svg
            width={size}
            height={size}
            viewBox={name === 'x' ? '0 0 1200 1227' : '0 0 24 24'}
        >
            {content}
        </Svg>
    );
}