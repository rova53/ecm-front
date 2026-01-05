'use client';

import { useEffect } from 'react';
import Link from 'next/link';

import styles from './MobileMenu.module.css';

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    className={styles.overlay}
                    onClick={onClose}
                />
            )}

            {/* Menu */}
            <div className={`${styles.menu} ${isOpen ? styles.open : ''}`}>
                <div className={styles.header}>
                    <h2 className={styles.title}>Menu</h2>
                    <button className={styles.closeButton} onClick={onClose} aria-label="Fermer">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                <nav className={styles.nav}>
                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>Catégories</h3>
                        <ul className={styles.list}>
                            <li>
                                <Link href="/products?sort=newest" onClick={onClose}>
                                    ✨ Nouveautés
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?discount=true" onClick={onClose}>
                                    🏷️ Promotions
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?category=electronics" onClick={onClose}>
                                    💻 Électronique
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?category=fashion" onClick={onClose}>
                                    👕 Mode
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?category=home" onClick={onClose}>
                                    🏠 Maison
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?category=sports" onClick={onClose}>
                                    ⚽ Sports
                                </Link>
                            </li>
                            <li>
                                <Link href="/products?category=beauty" onClick={onClose}>
                                    💄 Beauté
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>Mon compte</h3>
                        <ul className={styles.list}>
                            <li>
                                <Link href="/login" onClick={onClose}>
                                    Connexion
                                </Link>
                            </li>
                            <li>
                                <Link href="/account/profile" onClick={onClose}>
                                    Mon profil
                                </Link>
                            </li>
                            <li>
                                <Link href="/account/orders" onClick={onClose}>
                                    Mes commandes
                                </Link>
                            </li>
                            <li>
                                <Link href="/account/wishlist" onClick={onClose}>
                                    Mes favoris
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className={styles.section}>
                        <h3 className={styles.sectionTitle}>Aide</h3>
                        <ul className={styles.list}>
                            <li>
                                <Link href="/contact" onClick={onClose}>
                                    Contact
                                </Link>
                            </li>
                            <li>
                                <Link href="/help" onClick={onClose}>
                                    Centre d&apos;aide
                                </Link>
                            </li>
                        </ul>
                    </div>
                </nav>
            </div>
        </>
    );
}
