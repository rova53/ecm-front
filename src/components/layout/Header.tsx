'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

import { Logo } from '@/components/ui/Logo';
import { SearchBar } from './header/SearchBar';
import { CartButton } from './header/CartButton';
import { UserMenu } from './header/UserMenu';
import { MobileMenu } from './header/MobileMenu';
import { CategoryMenu } from './header/CategoryMenu';
import { MiniCart } from '@/components/cart';

import styles from './Header.module.css';

interface HeaderProps {
    sticky?: boolean;
}

export function Header({ sticky = true }: HeaderProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isMiniCartOpen, setIsMiniCartOpen] = useState(false);

    useEffect(() => {
        if (!sticky) return;

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [sticky]);

    return (
        <header
            className={`${styles.header} ${sticky ? styles.sticky : ''} ${isScrolled ? styles.scrolled : ''
                }`}
        >
            {/* Top Bar */}
            <div className={styles.topBar}>
                <div className={styles.container}>
                    <div className={styles.topBarContent}>
                        <p className={styles.topBarText}>
                            🎉 Livraison gratuite dès 50€ d&apos;achat
                        </p>
                        <div className={styles.topBarLinks}>
                            <Link href="/contact">Contact</Link>
                            <Link href="/help">Aide</Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className={styles.mainHeader}>
                <div className={styles.container}>
                    <div className={styles.headerContent}>
                        {/* Mobile Menu Button */}
                        <button
                            className={styles.mobileMenuButton}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Menu"
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                            >
                                {isMobileMenuOpen ? (
                                    <>
                                        <line x1="18" y1="6" x2="6" y2="18" />
                                        <line x1="6" y1="6" x2="18" y2="18" />
                                    </>
                                ) : (
                                    <>
                                        <line x1="3" y1="12" x2="21" y2="12" />
                                        <line x1="3" y1="6" x2="21" y2="6" />
                                        <line x1="3" y1="18" x2="21" y2="18" />
                                    </>
                                )}
                            </svg>
                        </button>

                        {/* Logo */}
                        <Link href="/" className={styles.logoLink}>
                            <Logo />
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className={styles.desktopNav}>
                            <CategoryMenu />
                        </nav>

                        {/* Search Bar */}
                        <div className={styles.searchWrapper}>
                            <SearchBar />
                        </div>

                        {/* Actions */}
                        <div className={styles.actions}>
                            <UserMenu />
                            <CartButton onClick={() => setIsMiniCartOpen(true)} />
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <MobileMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />

            {/* Mini Cart */}
            <MiniCart isOpen={isMiniCartOpen} onClose={() => setIsMiniCartOpen(false)} />
        </header>
    );
}
