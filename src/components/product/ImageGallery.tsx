'use client';

import { useState } from 'react';

import styles from './ImageGallery.module.css';

interface ImageGalleryProps {
    images: string[];
    productName: string;
}

export function ImageGallery({ images, productName }: ImageGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState(0);

    if (images.length === 0) return null;

    return (
        <div className={styles.gallery}>
            {/* Main Image */}
            <div className={styles.mainImageWrapper}>
                <img
                    src={images[selectedIndex]}
                    alt={`${productName} - Image ${selectedIndex + 1}`}
                    className={styles.mainImage}
                />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
                <div className={styles.thumbnails}>
                    {images.map((image, index) => (
                        <button
                            key={index}
                            className={`${styles.thumbnail} ${index === selectedIndex ? styles.active : ''
                                }`}
                            onClick={() => setSelectedIndex(index)}
                            aria-label={`Voir l'image ${index + 1}`}
                        >
                            <img src={image} alt={`${productName} - Miniature ${index + 1}`} />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
