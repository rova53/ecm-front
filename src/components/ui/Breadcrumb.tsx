import Link from 'next/link';

import styles from './Breadcrumb.module.css';

interface BreadcrumbItem {
    label: string;
    href?: string;
}

interface BreadcrumbProps {
    items: BreadcrumbItem[];
    separator?: React.ReactNode;
}

export function Breadcrumb({ items, separator }: BreadcrumbProps) {
    const defaultSeparator = (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <polyline points="9 18 15 12 9 6" />
        </svg>
    );

    return (
        <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <ol className={styles.list}>
                {items.map((item, index) => {
                    const isLast = index === items.length - 1;

                    return (
                        <li key={index} className={styles.item}>
                            {item.href && !isLast ? (
                                <Link href={item.href} className={styles.link}>
                                    {item.label}
                                </Link>
                            ) : (
                                <span
                                    className={styles.current}
                                    aria-current={isLast ? 'page' : undefined}
                                >
                                    {item.label}
                                </span>
                            )}

                            {!isLast && (
                                <span className={styles.separator} aria-hidden="true">
                                    {separator || defaultSeparator}
                                </span>
                            )}
                        </li>
                    );
                })}
            </ol>
        </nav>
    );
}
