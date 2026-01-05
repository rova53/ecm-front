'use client';

import Link from 'next/link';

import styles from './CategoryMenu.module.css';

const categories = [
    { name: 'Nouveautés', href: '/products?sort=newest', icon: '✨' },
    { name: 'Promotions', href: '/products?discount=true', icon: '🏷️' },
    { name: 'Électronique', href: '/products?category=electronics', icon: '💻' },
    { name: 'Mode', href: '/products?category=fashion', icon: '👕' },
    { name: 'Maison', href: '/products?category=home', icon: '🏠' },
    { name: 'Sports', href: '/products?category=sports', icon: '⚽' },
    { name: 'Beauté', href: '/products?category=beauty', icon: '💄' },
];

export function CategoryMenu() {
    return (
        <ul className={styles.categoryMenu}>
            {categories.map((category) => (
                <li key={category.href}>
                    <Link href={category.href} className={styles.categoryLink}>
                        <span className={styles.icon}>{category.icon}</span>
                        <span>{category.name}</span>
                    </Link>
                </li>
            ))}
        </ul>
    );
}
