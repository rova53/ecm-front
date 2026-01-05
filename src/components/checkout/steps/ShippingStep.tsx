'use client';

import { Button } from '@/components/ui';
import styles from './Steps.module.css';

interface ShippingStepProps {
    data: any;
    onUpdate: (data: any) => void;
    onNext: () => void;
    onBack: () => void;
}

const SHIPPING_OPTIONS = [
    {
        id: 'standard',
        name: 'Livraison standard',
        description: '5-7 jours ouvrés',
        price: 4.99,
        freeThreshold: 50,
        icon: '📦',
    },
    {
        id: 'express',
        name: 'Livraison express',
        description: '2-3 jours ouvrés',
        price: 9.99,
        icon: '🚀',
    },
    {
        id: 'priority',
        name: 'Livraison prioritaire',
        description: '24h',
        price: 14.99,
        icon: '⚡',
    },
];

export function ShippingStep({ data, onUpdate, onNext, onBack }: ShippingStepProps) {
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onNext();
    };

    return (
        <form onSubmit={handleSubmit} className={styles.stepForm}>
            <h2 className={styles.stepTitle}>Mode de livraison</h2>
            <p className={styles.stepDescription}>
                Choisissez votre mode de livraison préféré
            </p>

            <div className={styles.shippingOptions}>
                {SHIPPING_OPTIONS.map((option) => {
                    const isFree = option.freeThreshold && data.cartTotal >= option.freeThreshold;
                    const displayPrice = isFree ? 0 : option.price;

                    return (
                        <label
                            key={option.id}
                            className={`${styles.shippingOption} ${data.shippingMethod === option.id ? styles.selected : ''
                                }`}
                        >
                            <input
                                type="radio"
                                name="shippingMethod"
                                value={option.id}
                                checked={data.shippingMethod === option.id}
                                onChange={(e) => onUpdate({ shippingMethod: e.target.value })}
                                className={styles.radio}
                            />
                            <div className={styles.shippingOptionContent}>
                                <div className={styles.shippingOptionHeader}>
                                    <span className={styles.shippingIcon}>{option.icon}</span>
                                    <div className={styles.shippingInfo}>
                                        <strong className={styles.shippingName}>{option.name}</strong>
                                        <span className={styles.shippingDescription}>
                                            {option.description}
                                        </span>
                                    </div>
                                </div>
                                <div className={styles.shippingPrice}>
                                    {isFree ? (
                                        <span className={styles.freeShipping}>Gratuite</span>
                                    ) : (
                                        <span>{displayPrice.toFixed(2)} €</span>
                                    )}
                                </div>
                            </div>
                        </label>
                    );
                })}
            </div>

            <div className={styles.formActions}>
                <Button type="button" variant="outline" size="lg" onClick={onBack}>
                    ← Retour
                </Button>
                <Button type="submit" size="lg">
                    Continuer vers le paiement →
                </Button>
            </div>
        </form>
    );
}
