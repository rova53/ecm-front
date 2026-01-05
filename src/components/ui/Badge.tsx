import type { ReactNode, HTMLAttributes } from 'react';

import styles from './Badge.module.css';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    children: ReactNode;
    variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';
    size?: 'sm' | 'md' | 'lg';
    dot?: boolean;
}

export function Badge({
    children,
    variant = 'default',
    size = 'md',
    dot = false,
    className = '',
    ...rest
}: BadgeProps) {
    return (
        <span
            className={`${styles.badge} ${styles[variant]} ${styles[size]} ${dot ? styles.dot : ''
                } ${className}`}
            {...rest}
        >
            {children}
        </span>
    );
}
