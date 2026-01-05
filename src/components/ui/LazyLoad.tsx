'use client';

import React, { useEffect, useRef, useState, ComponentType, Suspense, lazy } from 'react';
import styles from './LazyLoad.module.css';

interface LazyLoadProps {
    /**
     * Composant enfant à charger de manière lazy
     */
    children: React.ReactNode;

    /**
     * Fallback pendant le chargement
     */
    fallback?: React.ReactNode;

    /**
     * Marge pour l'Intersection Observer (en px ou %)
     */
    rootMargin?: string;

    /**
     * Seuil de visibilité (0 à 1)
     */
    threshold?: number;

    /**
     * Hauteur minimale du conteneur
     */
    minHeight?: number | string;

    /**
     * Classe CSS personnalisée
     */
    className?: string;

    /**
     * Callback quand le composant devient visible
     */
    onVisible?: () => void;

    /**
     * Désactiver le lazy loading (utile pour le SSR ou les tests)
     */
    disabled?: boolean;
}

/**
 * Composant pour lazy load avec Intersection Observer
 * 
 * @example
 * <LazyLoad>
 *   <HeavyComponent />
 * </LazyLoad>
 */
export const LazyLoad: React.FC<LazyLoadProps> = ({
    children,
    fallback = <div className={styles.skeleton} />,
    rootMargin = '50px',
    threshold = 0.01,
    minHeight,
    className = '',
    onVisible,
    disabled = false,
}) => {
    const [isVisible, setIsVisible] = useState(disabled);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (disabled) return;

        const element = ref.current;
        if (!element) return;

        // Support pour Intersection Observer
        if (!('IntersectionObserver' in window)) {
            setIsVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    if (onVisible) {
                        onVisible();
                    }
                    observer.disconnect();
                }
            },
            {
                rootMargin,
                threshold,
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [disabled, rootMargin, threshold, onVisible]);

    const containerStyle: React.CSSProperties = {
        minHeight: typeof minHeight === 'number' ? `${minHeight}px` : minHeight,
    };

    return (
        <div ref={ref} className={`${styles.container} ${className}`} style={containerStyle}>
            {isVisible ? children : fallback}
        </div>
    );
};

/**
 * Hook pour détecter si un élément est visible
 */
export const useIntersectionObserver = (
    options?: IntersectionObserverInit
): [React.RefObject<HTMLElement>, boolean] => {
    const [isIntersecting, setIsIntersecting] = useState(false);
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        if (!('IntersectionObserver' in window)) {
            setIsIntersecting(true);
            return;
        }

        const observer = new IntersectionObserver(([entry]) => {
            setIsIntersecting(entry.isIntersecting);
        }, options);

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [options]);

    return [ref, isIntersecting];
};

/**
 * HOC pour rendre un composant lazy
 * 
 * @example
 * const LazyProduct = withLazyLoad(ProductCard);
 */
export function withLazyLoad<P extends object>(
    Component: ComponentType<P>,
    options?: {
        fallback?: React.ReactNode;
        rootMargin?: string;
        threshold?: number;
    }
) {
    return function LazyComponent(props: P) {
        return (
            <LazyLoad
                fallback={options?.fallback}
                rootMargin={options?.rootMargin}
                threshold={options?.threshold}
            >
                <Component {...props} />
            </LazyLoad>
        );
    };
}

/**
 * Composant pour lazy load d'images
 */
interface LazyImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
    src: string;
    alt: string;
    fallbackSrc?: string;
}

export const LazyImage: React.FC<LazyImageProps> = ({
    src,
    alt,
    fallbackSrc = '/images/placeholder.png',
    className = '',
    ...props
}) => {
    const [imgSrc, setImgSrc] = useState<string | null>(null);
    const [ref, isVisible] = useIntersectionObserver({
        rootMargin: '50px',
        threshold: 0.01,
    });

    useEffect(() => {
        if (isVisible && !imgSrc) {
            setImgSrc(src);
        }
    }, [isVisible, src, imgSrc]);

    const handleError = () => {
        if (fallbackSrc) {
            setImgSrc(fallbackSrc);
        }
    };

    return (
        <img
            ref={ref as React.RefObject<HTMLImageElement>}
            src={imgSrc || fallbackSrc}
            alt={alt}
            loading="lazy"
            onError={handleError}
            className={`${styles.lazyImage} ${className}`}
            {...props}
        />
    );
};

/**
 * Composant section avec lazy loading du contenu
 */
interface LazySectionProps {
    children: React.ReactNode;
    title?: string;
    className?: string;
    skeleton?: React.ReactNode;
}

export const LazySection: React.FC<LazySectionProps> = ({
    children,
    title,
    className = '',
    skeleton,
}) => {
    const [ref, isVisible] = useIntersectionObserver({
        rootMargin: '100px',
        threshold: 0,
    });

    return (
        <section ref={ref as React.RefObject<HTMLElement>} className={className}>
            {title && <h2>{title}</h2>}
            {isVisible ? (
                children
            ) : skeleton ? (
                skeleton
            ) : (
                <div className={styles.sectionSkeleton}>
                    <div className={styles.skeletonLine} />
                    <div className={styles.skeletonLine} />
                    <div className={styles.skeletonLine} />
                </div>
            )}
        </section>
    );
};

/**
 * Helper pour créer un lazy component avec React.lazy
 * 
 * @example
 * const HeavyChart = createLazyComponent(() => import('./HeavyChart'));
 */
export function createLazyComponent<T extends ComponentType<any>>(
    importFunc: () => Promise<{ default: T }>,
    fallback?: React.ReactNode
) {
    const LazyComponent = lazy(importFunc);

    return function LazyWrapper(props: React.ComponentProps<T>) {
        return (
            <Suspense fallback={fallback || <div className={styles.skeleton} />}>
                <LazyComponent {...props} />
            </Suspense>
        );
    };
}

/**
 * Composant pour précharger les ressources au survol
 */
interface PrefetchOnHoverProps {
    children: React.ReactNode;
    onPrefetch: () => void | Promise<void>;
    className?: string;
}

export const PrefetchOnHover: React.FC<PrefetchOnHoverProps> = ({
    children,
    onPrefetch,
    className = '',
}) => {
    const [hasPrefetched, setHasPrefetched] = useState(false);

    const handleMouseEnter = () => {
        if (!hasPrefetched) {
            onPrefetch();
            setHasPrefetched(true);
        }
    };

    return (
        <div onMouseEnter={handleMouseEnter} className={className}>
            {children}
        </div>
    );
};

/**
 * Hook pour précharger des données au scroll
 */
export const usePrefetchOnScroll = (
    prefetchFn: () => void | Promise<void>,
    options?: {
        threshold?: number;
        enabled?: boolean;
    }
) => {
    const { threshold = 0.5, enabled = true } = options || {};
    const [hasPrefetched, setHasPrefetched] = useState(false);

    useEffect(() => {
        if (!enabled || hasPrefetched) return;

        const handleScroll = () => {
            const scrollHeight = document.documentElement.scrollHeight;
            const scrollTop = window.scrollY;
            const clientHeight = window.innerHeight;
            const scrollPercentage = (scrollTop + clientHeight) / scrollHeight;

            if (scrollPercentage >= threshold && !hasPrefetched) {
                prefetchFn();
                setHasPrefetched(true);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [prefetchFn, threshold, enabled, hasPrefetched]);

    return hasPrefetched;
};

export default LazyLoad;
