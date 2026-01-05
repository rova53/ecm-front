'use client';

import Link from 'next/link';
import { Button } from '@/components/ui';

import styles from './Hero.module.css';

interface HeroProps {
    title: string;
    subtitle: string;
    ctaText: string;
    ctaLink: string;
    backgroundImage?: string;
    secondaryCtaText?: string;
    secondaryCtaLink?: string;
}

export function Hero({
    title,
    subtitle,
    ctaText,
    ctaLink,
    backgroundImage,
    secondaryCtaText,
    secondaryCtaLink,
}: HeroProps) {
    return (
        <section
            className={styles.hero}
            style={
                backgroundImage
                    ? {
                        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url(${backgroundImage})`,
                    }
                    : undefined
            }
        >
            <div className={styles.container}>
                <div className={styles.content}>
                    <h1 className={styles.title}>{title}</h1>
                    <p className={styles.subtitle}>{subtitle}</p>

                    <div className={styles.actions}>
                        <Link href={ctaLink}>
                            <Button size="lg">{ctaText}</Button>
                        </Link>
                        {secondaryCtaText && secondaryCtaLink && (
                            <Link href={secondaryCtaLink}>
                                <Button size="lg" variant="outline">
                                    {secondaryCtaText}
                                </Button>
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
