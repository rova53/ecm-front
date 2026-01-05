'use client';

import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cart.store';

import styles from './CartButton.module.css';

interface CartButtonProps {
    onClick?: () => void;
}

export function CartButton({ onClick }: CartButtonProps) {
    const [itemCount, setItemCount] = useState(0);
    const { getTotalItems } = useCartStore();

    useEffect(() => {
        setItemCount(getTotalItems());
    }, [getTotalItems]);

    return (
        <button className={styles.cartButton} onClick={onClick} type="button">
            <div className={styles.iconWrapper}>
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <circle cx="9" cy="21" r="1" />
                    <circle cx="20" cy="21" r="1" />
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                {itemCount > 0 && (
                    <span className={styles.badge}>{itemCount > 99 ? '99+' : itemCount}</span>
                )}
            </div>
            <span className={styles.label}>Panier</span>
        </button>
    );
}
