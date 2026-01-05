import type { ReactNode, HTMLAttributes } from 'react';

import styles from './Card.module.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    variant?: 'default' | 'bordered' | 'elevated';
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function Card({
    children,
    variant = 'default',
    padding = 'md',
    className = '',
    ...rest
}: CardProps) {
    return (
        <div
            className={`${styles.card} ${styles[variant]} ${styles[`padding-${padding}`]} ${className}`}
            {...rest}
        >
            {children}
        </div>
    );
}

interface CardHeaderProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    title?: string;
    subtitle?: string;
    actions?: ReactNode;
}

export function CardHeader({
    children,
    title,
    subtitle,
    actions,
    className = '',
    ...rest
}: CardHeaderProps) {
    return (
        <div className={`${styles.header} ${className}`} {...rest}>
            <div className={styles.headerContent}>
                {title && <h3 className={styles.title}>{title}</h3>}
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                {!title && !subtitle && children}
            </div>
            {actions && <div className={styles.actions}>{actions}</div>}
        </div>
    );
}

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

export function CardContent({ children, className = '', ...rest }: CardContentProps) {
    return (
        <div className={`${styles.content} ${className}`} {...rest}>
            {children}
        </div>
    );
}

interface CardFooterProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

export function CardFooter({ children, className = '', ...rest }: CardFooterProps) {
    return (
        <div className={`${styles.footer} ${className}`} {...rest}>
            {children}
        </div>
    );
}
