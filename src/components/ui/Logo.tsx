import Image from 'next/image';

import { useTheme } from '@/contexts/ThemeContext';

interface LogoProps {
    variant?: 'main' | 'alt';
    width?: number;
    height?: number;
    className?: string;
}

/**
 * Composant Logo dynamique basé sur le thème
 */
export function Logo({ variant = 'main', width, height, className = '' }: LogoProps) {
    const { theme } = useTheme();

    const logoSrc = variant === 'alt' && theme.logo.alt ? theme.logo.alt : theme.logo.main;
    const logoWidth = width || theme.logo.width || 180;
    const logoHeight = height || theme.logo.height || 40;

    return (
        <Image
            src={logoSrc}
            alt={theme.name}
            width={logoWidth}
            height={logoHeight}
            className={className}
            priority
        />
    );
}
