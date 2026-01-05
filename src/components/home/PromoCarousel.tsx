'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button, Badge } from '@/components/ui';

import styles from './PromoCarousel.module.css';

interface PromoSlide {
    id: string;
    title: string;
    description: string;
    image: string;
    badge?: string;
    ctaText: string;
    ctaLink: string;
}

interface PromoCarouselProps {
    slides: PromoSlide[];
    autoPlayDelay?: number;
}

export function PromoCarousel({ slides, autoPlayDelay = 5000 }: PromoCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (slides.length <= 1) return;

        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % slides.length);
        }, autoPlayDelay);

        return () => clearInterval(timer);
    }, [slides.length, autoPlayDelay]);

    const goToSlide = (index: number) => {
        setCurrentIndex(index);
    };

    const goToPrevious = () => {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
    };

    const goToNext = () => {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
    };

    if (slides.length === 0) return null;

    return (
        <section className={styles.carousel}>
            <div className={styles.slideContainer}>
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`${styles.slide} ${index === currentIndex ? styles.active : ''}`}
                        style={{ backgroundImage: `url(${slide.image})` }}
                    >
                        <div className={styles.overlay} />
                        <div className={styles.content}>
                            {slide.badge && (
                                <Badge variant="danger" size="lg">
                                    {slide.badge}
                                </Badge>
                            )}
                            <h2 className={styles.title}>{slide.title}</h2>
                            <p className={styles.description}>{slide.description}</p>
                            <Link href={slide.ctaLink}>
                                <Button size="lg">{slide.ctaText}</Button>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {/* Navigation Arrows */}
            {slides.length > 1 && (
                <>
                    <button
                        className={`${styles.navButton} ${styles.prev}`}
                        onClick={goToPrevious}
                        aria-label="Slide précédent"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <polyline points="15 18 9 12 15 6" />
                        </svg>
                    </button>
                    <button
                        className={`${styles.navButton} ${styles.next}`}
                        onClick={goToNext}
                        aria-label="Slide suivant"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                            <polyline points="9 18 15 12 9 6" />
                        </svg>
                    </button>
                </>
            )}

            {/* Dots Indicator */}
            {slides.length > 1 && (
                <div className={styles.dots}>
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.dot} ${index === currentIndex ? styles.activeDot : ''}`}
                            onClick={() => goToSlide(index)}
                            aria-label={`Aller au slide ${index + 1}`}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}
