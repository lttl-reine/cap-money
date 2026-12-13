import Svg, { Circle, Path } from 'react-native-svg';

export function DefaultAvatar({ size = 40 }: { size?: number }) {
    return (
        <Svg width={size} height={size} viewBox="0 0 40 40">
            <Circle cx="20" cy="20" r="20" fill="#2B3040" />
            <Circle cx="20" cy="15" r="7" fill="#596A95" />
            <Path d="M6 36c2-7 8-10 14-10s12 3 14 10" fill="#596A95" />
        </Svg>
    );
}