'use client';

import { useState } from 'react';
import type { Product, ProductReview } from '@/types';

import styles from './ProductTabs.module.css';

interface ProductTabsProps {
    product: Product;
}

type TabType = 'description' | 'specifications' | 'reviews';

export function ProductTabs({ product }: ProductTabsProps) {
    const [activeTab, setActiveTab] = useState<TabType>('description');

    const tabs = [
        { id: 'description' as TabType, label: 'Description' },
        { id: 'specifications' as TabType, label: 'Caractéristiques' },
        { id: 'reviews' as TabType, label: `Avis (${product.reviews?.length || 0})` },
    ];

    return (
        <div className={styles.tabs}>
            {/* Tab Headers */}
            <div className={styles.tabHeaders}>
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        className={`${styles.tabHeader} ${activeTab === tab.id ? styles.active : ''
                            }`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className={styles.tabContent}>
                {activeTab === 'description' && (
                    <div className={styles.description}>
                        <h3>Description du produit</h3>
                        <p>{product.description}</p>
                        {/* Ajouter plus de contenu descriptif ici */}
                    </div>
                )}

                {activeTab === 'specifications' && (
                    <div className={styles.specifications}>
                        <h3>Caractéristiques techniques</h3>
                        {product.specifications ? (
                            <table className={styles.specsTable}>
                                <tbody>
                                    {Object.entries(product.specifications).map(
                                        ([key, value]) => (
                                            <tr key={key}>
                                                <td className={styles.specLabel}>{key}</td>
                                                <td className={styles.specValue}>{value}</td>
                                            </tr>
                                        )
                                    )}
                                </tbody>
                            </table>
                        ) : (
                            <p className={styles.noData}>
                                Aucune caractéristique technique disponible.
                            </p>
                        )}
                    </div>
                )}

                {activeTab === 'reviews' && (
                    <div className={styles.reviews}>
                        <h3>Avis clients</h3>
                        {product.reviews && product.reviews.length > 0 ? (
                            <div className={styles.reviewsList}>
                                {product.reviews.map((review) => (
                                    <ReviewCard key={review.id} review={review} />
                                ))}
                            </div>
                        ) : (
                            <p className={styles.noData}>
                                Aucun avis pour le moment. Soyez le premier à donner votre
                                avis !
                            </p>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

function ReviewCard({ review }: { review: ProductReview }) {
    return (
        <div className={styles.reviewCard}>
            <div className={styles.reviewHeader}>
                <div>
                    <div className={styles.reviewUser}>{review.userName}</div>
                    <div className={styles.reviewDate}>
                        {new Date(review.date).toLocaleDateString('fr-FR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                        })}
                    </div>
                </div>
                <div className={styles.reviewStars}>
                    {[...Array(5)].map((_, i) => (
                        <svg
                            key={i}
                            className={i < review.rating ? styles.starFilled : styles.starEmpty}
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                        >
                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                    ))}
                </div>
            </div>
            <p className={styles.reviewComment}>{review.comment}</p>
        </div>
    );
}
