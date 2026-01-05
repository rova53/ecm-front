'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui';
import styles from './Steps.module.css';

interface ConfirmationStepProps {
    data: any;
    items: any[];
    totalPrice: number;
    shippingCost: number;
    finalTotal: number;
    onConfirm: () => void;
    onBack: () => void;
    orderConfirmed: boolean;
}

export function ConfirmationStep({
    data,
    items,
    totalPrice,
    shippingCost,
    finalTotal,
    onConfirm,
    onBack,
    orderConfirmed,
}: ConfirmationStepProps) {
    const router = useRouter();

    const handleConfirmOrder = () => {
        // Sauvegarder les détails de la commande
        const orderNumber = `ORD-${Date.now()}`;
        const orderDetails = {
            orderNumber,
            items: items.map((item) => ({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: item.quantity,
                image: item.image,
            })),
            address: {
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                phone: data.phone,
                address: data.address,
                city: data.city,
                postalCode: data.postalCode,
                country: data.country,
            },
            shipping: {
                method: data.shippingMethod,
                cost: shippingCost,
            },
            payment: {
                method: data.paymentMethod,
            },
            totals: {
                subtotal: totalPrice,
                shipping: shippingCost,
                total: finalTotal,
            },
        };

        // Sauvegarder dans sessionStorage
        sessionStorage.setItem('lastOrder', JSON.stringify(orderDetails));

        // Appeler le callback de confirmation
        onConfirm();

        // Rediriger vers la page de confirmation
        setTimeout(() => {
            router.push(`/order-confirmation?order=${orderNumber}`);
        }, 100);
    };

    if (orderConfirmed) {
        return (
            <div className={styles.confirmationSuccess}>
                <div className={styles.successIcon}>⏳</div>
                <h2 className={styles.successTitle}>Redirection...</h2>
                <p className={styles.successMessage}>
                    Vous allez être redirigé vers la page de confirmation
                </p>
            </div>
        );
    }

    const shippingMethodLabel = {
        standard: 'Livraison standard (5-7 jours)',
        express: 'Livraison express (2-3 jours)',
        priority: 'Livraison prioritaire (24h)',
    }[data.shippingMethod as 'standard' | 'express' | 'priority'] || data.shippingMethod;

    const paymentMethodLabel = {
        card: 'Carte bancaire',
        paypal: 'PayPal',
        transfer: 'Virement bancaire',
    }[data.paymentMethod as 'card' | 'paypal' | 'transfer'] || data.paymentMethod;

    return (
        <div className={styles.confirmationStep}>
            <h2 className={styles.stepTitle}>Confirmation de commande</h2>
            <p className={styles.stepDescription}>
                Vérifiez vos informations avant de finaliser votre commande
            </p>

            {/* Adresse de livraison */}
            <div className={styles.confirmationSection}>
                <div className={styles.confirmationSectionHeader}>
                    <h3 className={styles.confirmationSectionTitle}>📍 Adresse de livraison</h3>
                    <button type="button" className={styles.editButton} onClick={onBack}>
                        Modifier
                    </button>
                </div>
                <div className={styles.confirmationSectionContent}>
                    <p>
                        <strong>
                            {data.firstName} {data.lastName}
                        </strong>
                    </p>
                    <p>{data.address}</p>
                    <p>
                        {data.postalCode} {data.city}
                    </p>
                    <p>{data.country}</p>
                    <p>
                        Email : {data.email}
                        <br />
                        Tél : {data.phone}
                    </p>
                </div>
            </div>

            {/* Mode de livraison */}
            <div className={styles.confirmationSection}>
                <div className={styles.confirmationSectionHeader}>
                    <h3 className={styles.confirmationSectionTitle}>🚚 Mode de livraison</h3>
                    <button type="button" className={styles.editButton} onClick={onBack}>
                        Modifier
                    </button>
                </div>
                <div className={styles.confirmationSectionContent}>
                    <p>
                        <strong>{shippingMethodLabel}</strong>
                    </p>
                    <p className={styles.shippingCost}>
                        {shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)} €`}
                    </p>
                </div>
            </div>

            {/* Mode de paiement */}
            <div className={styles.confirmationSection}>
                <div className={styles.confirmationSectionHeader}>
                    <h3 className={styles.confirmationSectionTitle}>💳 Mode de paiement</h3>
                    <button type="button" className={styles.editButton} onClick={onBack}>
                        Modifier
                    </button>
                </div>
                <div className={styles.confirmationSectionContent}>
                    <p>
                        <strong>{paymentMethodLabel}</strong>
                    </p>
                    {data.paymentMethod === 'card' && data.cardNumber && (
                        <p className={styles.cardInfo}>•••• •••• •••• {data.cardNumber.slice(-4)}</p>
                    )}
                </div>
            </div>

            {/* Articles */}
            <div className={styles.confirmationSection}>
                <h3 className={styles.confirmationSectionTitle}>🛍️ Articles ({items.length})</h3>
                <div className={styles.confirmationItems}>
                    {items.map((item) => (
                        <div key={item.product.id} className={styles.confirmationItem}>
                            <div className={styles.confirmationItemInfo}>
                                <span className={styles.confirmationItemName}>{item.product.name}</span>
                                <span className={styles.confirmationItemQty}>Quantité: {item.quantity}</span>
                            </div>
                            <span className={styles.confirmationItemPrice}>
                                {(item.product.price * item.quantity).toFixed(2)} €
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Total */}
            <div className={styles.confirmationTotal}>
                <div className={styles.confirmationTotalRow}>
                    <span>Sous-total</span>
                    <span>{totalPrice.toFixed(2)} €</span>
                </div>
                <div className={styles.confirmationTotalRow}>
                    <span>Livraison</span>
                    <span>{shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)} €`}</span>
                </div>
                <div className={styles.confirmationTotalDivider} />
                <div className={`${styles.confirmationTotalRow} ${styles.confirmationTotalFinal}`}>
                    <span>Total à payer</span>
                    <span className={styles.confirmationTotalAmount}>{finalTotal.toFixed(2)} €</span>
                </div>
            </div>

            {/* Conditions */}
            <div className={styles.confirmationTerms}>
                <label className={styles.checkboxLabel}>
                    <input type="checkbox" required className={styles.checkbox} />
                    <span>
                        J'accepte les{' '}
                        <a href="/terms" target="_blank" rel="noopener noreferrer">
                            conditions générales de vente
                        </a>
                    </span>
                </label>
            </div>

            <div className={styles.formActions}>
                <Button type="button" variant="outline" size="lg" onClick={onBack}>
                    ← Retour
                </Button>
                <Button type="button" size="lg" onClick={handleConfirmOrder}>
                    Confirmer la commande
                </Button>
            </div>
        </div>
    );
}
