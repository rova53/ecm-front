'use client';

import React, { useState, useEffect } from 'react';
import Image, { ImageProps } from 'next/image';
import styles from './OptimizedImage.module.css';

interface OptimizedImageProps extends Omit<ImageProps, 'placeholder' | 'blurDataURL'> {
    /**
     * URL de l'image
     */
    src: string;

    /**
     * Texte alternatif (obligatoire pour l'accessibilité)
     */
    alt: string;

    /**
     * Largeur de l'image
     */
    width?: number;

    /**
     * Hauteur de l'image
     */
    height?: number;

    /**
     * Activer le lazy loading (par défaut: true)
     */
    lazy?: boolean;

    /**
     * Activer le placeholder blur (par défaut: true)
     */
    blur?: boolean;

    /**
     * Priorité de chargement (désactive lazy loading si true)
     */
    priority?: boolean;

    /**
     * Classe CSS personnalisée
     */
    className?: string;

    /**
     * Comportement en cas d'erreur
     */
    fallbackSrc?: string;

    /**
     * Callback après chargement
     */
    onLoad?: () => void;

    /**
     * Afficher un skeleton pendant le chargement
     */
    showSkeleton?: boolean;
}

/**
 * Composant d'image optimisé avec :
 * - Formats modernes (WebP, AVIF)
 * - Lazy loading
 * - Placeholder blur
 * - Gestion d'erreur
 * - Skeleton loader
 * 
 * @example
 * <OptimizedImage
 *   src="/products/shoe.jpg"
 *   alt="Chaussure de sport"
 *   width={800}
 *   height={600}
 * />
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
    src,
    alt,
    width,
    height,
    lazy = true,
    blur = true,
    priority = false,
    className = '',
    fallbackSrc = '/images/placeholder.png',
    onLoad,
    showSkeleton = true,
    fill,
    ...props
}) => {
    const [imgSrc, setImgSrc] = useState(src);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        setImgSrc(src);
        setIsLoading(true);
        setHasError(false);
    }, [src]);

    const handleLoad = () => {
        setIsLoading(false);
        if (onLoad) {
            onLoad();
        }
    };

    const handleError = () => {
        setHasError(true);
        setIsLoading(false);
        if (fallbackSrc) {
            setImgSrc(fallbackSrc);
        }
    };

    // Générer un placeholder blur simple
    const getBlurDataURL = () => {
        if (!blur) return undefined;

        // Placeholder SVG simple pour éviter les requêtes externes
        const shimmer = (w: number, h: number) => `
            <svg width="${w}" height="${h}" version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
                <defs>
                    <linearGradient id="g">
                        <stop stop-color="#f6f7f8" offset="0%" />
                        <stop stop-color="#edeef1" offset="20%" />
                        <stop stop-color="#f6f7f8" offset="40%" />
                        <stop stop-color="#f6f7f8" offset="100%" />
                    </linearGradient>
                </defs>
                <rect width="${w}" height="${h}" fill="#f6f7f8" />
                <rect id="r" width="${w}" height="${h}" fill="url(#g)" />
            </svg>`;

        const toBase64 = (str: string) =>
            typeof window === 'undefined'
                ? Buffer.from(str).toString('base64')
                : window.btoa(str);

        const w = width || 700;
        const h = height || 475;

        return `data:image/svg+xml;base64,${toBase64(shimmer(w, h))}`;
    };

    const imageProps: Partial<ImageProps> = {
        src: imgSrc,
        alt,
        onLoad: handleLoad,
        onError: handleError,
        loading: priority ? 'eager' : lazy ? 'lazy' : 'eager',
        quality: 85,
        ...props,
    };

    if (blur && !priority) {
        imageProps.placeholder = 'blur';
        imageProps.blurDataURL = getBlurDataURL();
    }

    if (fill) {
        imageProps.fill = true;
        imageProps.sizes = props.sizes || '100vw';
    } else if (width && height) {
        imageProps.width = width;
        imageProps.height = height;
    }

    return (
        <div className={`${styles.imageContainer} ${className}`}>
            {showSkeleton && isLoading && !priority && (
                <div className={styles.skeleton} />
            )}

            <Image
                {...(imageProps as ImageProps)}
                className={`${styles.image} ${isLoading ? styles.loading : styles.loaded} ${hasError ? styles.error : ''
                    }`}
                priority={priority}
            />

            {hasError && (
                <div className={styles.errorOverlay}>
                    <span className={styles.errorIcon}>🖼️</span>
                    <span className={styles.errorText}>Image indisponible</span>
                </div>
            )}
        </div>
    );
};

/**
 * Composant d'image de produit optimisé avec ratio 4:3
 */
export const ProductImage: React.FC<Omit<OptimizedImageProps, 'width' | 'height'> & {
    size?: 'small' | 'medium' | 'large';
}> = ({ size = 'medium', ...props }) => {
    const sizes = {
        small: { width: 300, height: 225 },
        medium: { width: 600, height: 450 },
        large: { width: 1200, height: 900 },
    };

    return (
        <OptimizedImage
            {...props}
            width={sizes[size].width}
            height={sizes[size].height}
            sizes={
                size === 'small'
                    ? '(max-width: 640px) 100vw, 300px'
                    : size === 'medium'
                        ? '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px'
                        : '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 1200px'
            }
        />
    );
};

/**
 * Composant d'avatar optimisé (format carré)
 */
export const AvatarImage: React.FC<Omit<OptimizedImageProps, 'width' | 'height'> & {
    size?: number;
}> = ({ size = 48, ...props }) => {
    return (
        <OptimizedImage
            {...props}
            width={size}
            height={size}
            className={`${styles.avatar} ${props.className || ''}`}
            sizes={`${size}px`}
        />
    );
};

/**
 * Composant pour image en arrière-plan avec overlay
 */
export const BackgroundImage: React.FC<OptimizedImageProps & {
    overlay?: boolean;
    overlayOpacity?: number;
    children?: React.ReactNode;
}> = ({ overlay = false, overlayOpacity = 0.4, children, ...props }) => {
    return (
        <div className={styles.backgroundContainer}>
            <OptimizedImage {...props} fill className={styles.backgroundImage} />
            {overlay && (
                <div
                    className={styles.overlay}
                    style={{ backgroundColor: `rgba(0, 0, 0, ${overlayOpacity})` }}
                />
            )}
            {children && <div className={styles.backgroundContent}>{children}</div>}
        </div>
    );
};

export default OptimizedImage;
