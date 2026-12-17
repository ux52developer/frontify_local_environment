import { useBlockSettings } from '@frontify/app-bridge';
import { type BlockProps, type Color } from '@frontify/guideline-blocks-settings';
import { type FC } from 'react';

type Settings = {
    color: Color;
};

const toCssRgbaString = (color: Color): string => {
    return `rgba(${color.red}, ${color.green}, ${color.blue}, ${color.alpha})`;
};

export const ExampleBlock: FC<BlockProps> = ({ appBridge }) => {
    const [blockSettings] = useBlockSettings<Settings>(appBridge);
    const cssFormattedColor = toCssRgbaString(blockSettings.color);

    return (
        <p style={{ color: cssFormattedColor, textDecoration: 'underline' }}>
            Bloque de ejemplo en {blockSettings.color.name ?? cssFormattedColor}
        </p>
    );
};
