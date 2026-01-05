'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui';
import styles from './OrderConfirmationContent.module.css';

interface OrderDetails {
    orderNumber: string;
    date: string;
    items: Array<{
        id: number;
        name: string;
        price: number;
        quantity: number;
        image: string;
    }>;
    address: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        address: string;
        city: string;
        postalCode: string;
        country: string;
    };
    shipping: {
        method: string;
        cost: number;
    };
    payment: {
        method: string;
    };
    totals: {
        subtotal: number;
        shipping: number;
        total: number;
    };
}

export function OrderConfirmationContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [orderDetails, setOrderDetails] = useState<OrderDetails | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Récupérer les détails de la commande depuis les paramètres URL ou sessionStorage
        const orderNumber = searchParams.get('order') || `ORD-${Date.now()}`;

        // Dans une vraie app, on récupérerait les détails depuis une API
        // Ici, on simule avec des données du sessionStorage
        const storedOrder = sessionStorage.getItem('lastOrder');

        if (storedOrder) {
            const order = JSON.parse(storedOrder);
            setOrderDetails({
                ...order,
                orderNumber,
                date: new Date().toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit',
                }),
            });
            // Nettoyer après lecture
            sessionStorage.removeItem('lastOrder');
        } else {
            // Pas de commande trouvée, rediriger vers l'accueil
            router.push('/');
        }

        setLoading(false);
    }, [searchParams, router]);

    if (loading) {
        return (
            <div className={styles.loading}>
                <div className={styles.spinner}></div>
                <p>Chargement de votre commande...</p>
            </div>
        );
    }

    if (!orderDetails) {
        return null;
    }

    const shippingMethodLabels: Record<string, string> = {
        standard: 'Livraison standard (5-7 jours)',
        express: 'Livraison express (2-3 jours)',
        priority: 'Livraison prioritaire (24h)',
    };

    const paymentMethodLabels: Record<string, string> = {
        card: 'Carte bancaire',
        paypal: 'PayPal',
        transfer: 'Virement bancaire',
    };

    return (
        <div className={styles.confirmationContainer}>
            {/* En-tête de succès */}
            <div className={styles.successHeader}>
                <div className={styles.successIcon}>✓</div>
                <h1 className={styles.successTitle}>Commande confirmée !</h1>
                <p className={styles.successMessage}>
                    Merci pour votre commande. Un email de confirmation a été envoyé à{' '}
                    <strong>{orderDetails.address.email}</strong>
                </p>
            </div>

            {/* Numéro de commande */}
            <div className={styles.orderNumberCard}>
                <div className={styles.orderNumberLabel}>Numéro de commande</div>
                <div className={styles.orderNumberValue}>{orderDetails.orderNumber}</div>
                <div className={styles.orderDate}>{orderDetails.date}</div>
            </div>

            {/* Détails de la commande */}
            <div className={styles.orderDetailsGrid}>
                {/* Articles commandés */}
                <div className={styles.detailsSection}>
                    <h2 className={styles.sectionTitle}>Articles commandés</h2>
                    <div className={styles.itemsList}>
                        {orderDetails.items.map((item) => (
                            <div key={item.id} className={styles.orderItem}>
                                <div className={styles.itemImage}>
                                    <Image
                                        src={item.image}
                                        alt={item.name}
                                        width={80}
                                        height={80}
                                        style={{ objectFit: 'cover', borderRadius: '8px' }}
                                    />
                                </div>
                                <div className={styles.itemDetails}>
                                    <div className={styles.itemName}>{item.name}</div>
                                    <div className={styles.itemQuantity}>
                                        Quantité : {item.quantity}
                                    </div>
                                    <div className={styles.itemPrice}>
                                        {item.price.toFixed(2)} € × {item.quantity}
                                    </div>
                                </div>
                                <div className={styles.itemTotal}>
                                    {(item.price * item.quantity).toFixed(2)} €
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Informations de livraison */}
                <div className={styles.detailsSection}>
                    <h2 className={styles.sectionTitle}>Adresse de livraison</h2>
                    <div className={styles.addressCard}>
                        <p className={styles.addressName}>
                            {orderDetails.address.firstName} {orderDetails.address.lastName}
                        </p>
                        <p>{orderDetails.address.address}</p>
                        <p>
                            {orderDetails.address.postalCode} {orderDetails.address.city}
                        </p>
                        <p>{orderDetails.address.country}</p>
                        <p className={styles.contactInfo}>{orderDetails.address.phone}</p>
                        <p className={styles.contactInfo}>{orderDetails.address.email}</p>
                    </div>
                </div>

                {/* Mode de livraison */}
                <div className={styles.detailsSection}>
                    <h2 className={styles.sectionTitle}>Mode de livraison</h2>
                    <div className={styles.infoCard}>
                        <p className={styles.methodName}>
                            {shippingMethodLabels[orderDetails.shipping.method] ||
                                orderDetails.shipping.method}
                        </p>
                        <p className={styles.methodCost}>
                            {orderDetails.shipping.cost === 0
                                ? 'Gratuit'
                                : `${orderDetails.shipping.cost.toFixed(2)} €`}
                        </p>
                    </div>
                </div>

                {/* Mode de paiement */}
                <div className={styles.detailsSection}>
                    <h2 className={styles.sectionTitle}>Mode de paiement</h2>
                    <div className={styles.infoCard}>
                        <p className={styles.methodName}>
                            {paymentMethodLabels[orderDetails.payment.method] ||
                                orderDetails.payment.method}
                        </p>
                        {orderDetails.payment.method === 'transfer' && (
                            <p className={styles.paymentNote}>
                                Vous recevrez les instructions par email
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Récapitulatif des totaux */}
            <div className={styles.totalsCard}>
                <h2 className={styles.sectionTitle}>Récapitulatif</h2>
                <div className={styles.totalsContent}>
                    <div className={styles.totalRow}>
                        <span>Sous-total</span>
                        <span>{orderDetails.totals.subtotal.toFixed(2)} €</span>
                    </div>
                    <div className={styles.totalRow}>
                        <span>Livraison</span>
                        <span>
                            {orderDetails.totals.shipping === 0
                                ? 'Gratuit'
                                : `${orderDetails.totals.shipping.toFixed(2)} €`}
                        </span>
                    </div>
                    <div className={styles.totalDivider}></div>
                    <div className={styles.totalRowFinal}>
                        <span>Total</span>
                        <span className={styles.totalAmount}>
                            {orderDetails.totals.total.toFixed(2)} €
                        </span>
                    </div>
                </div>
            </div>

            {/* Informations supplémentaires */}
            <div className={styles.additionalInfo}>
                <div className={styles.infoBox}>
                    <div className={styles.infoIcon}>📧</div>
                    <div>
                        <h3>Email de confirmation</h3>
                        <p>
                            Un email récapitulatif a été envoyé à votre adresse. Consultez également
                            vos spams si vous ne le trouvez pas.
                        </p>
                    </div>
                </div>
                <div className={styles.infoBox}>
                    <div className={styles.infoIcon}>📦</div>
                    <div>
                        <h3>Suivi de livraison</h3>
                        <p>
                            Vous recevrez un email avec un lien de suivi dès que votre colis sera
                            expédié.
                        </p>
                    </div>
                </div>
                <div className={styles.infoBox}>
                    <div className={styles.infoIcon}>💬</div>
                    <div>
                        <h3>Besoin d&apos;aide ?</h3>
                        <p>
                            Notre service client est disponible pour répondre à toutes vos
                            questions.
                        </p>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className={styles.actionsContainer}>
                <Link href="/">
                    <Button variant="secondary" size="lg">
                        Continuer mes achats
                    </Button>
                </Link>
                <Link href="/account/orders">
                    <Button variant="primary" size="lg">
                        Voir mes commandes
                    </Button>
                </Link>
            </div>
        </div>
    );
}
