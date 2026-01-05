'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/cart.store';

import { AddressStep } from './steps/AddressStep';
import { ShippingStep } from './steps/ShippingStep';
import { PaymentStep } from './steps/PaymentStep';
import { ConfirmationStep } from './steps/ConfirmationStep';

import styles from './CheckoutPageContent.module.css';

type CheckoutStep = 'address' | 'shipping' | 'payment' | 'confirmation';

interface CheckoutData {
    // Adresse
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;

    // Livraison
    shippingMethod: 'standard' | 'express' | 'priority';

    // Paiement
    paymentMethod: 'card' | 'paypal' | 'transfer';
    cardNumber?: string;
    cardExpiry?: string;
    cardCvc?: string;
}

const STEPS: { id: CheckoutStep; label: string; number: number }[] = [
    { id: 'address', label: 'Adresse', number: 1 },
    { id: 'shipping', label: 'Livraison', number: 2 },
    { id: 'payment', label: 'Paiement', number: 3 },
    { id: 'confirmation', label: 'Confirmation', number: 4 },
];

export function CheckoutPageContent() {
    const router = useRouter();
    const [hydrated, setHydrated] = useState(false);
    const { items, getTotalPrice, clearCart } = useCartStore();

    const [currentStep, setCurrentStep] = useState<CheckoutStep>('address');
    const [checkoutData, setCheckoutData] = useState<CheckoutData>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        postalCode: '',
        country: 'France',
        shippingMethod: 'standard',
        paymentMethod: 'card',
    });
    const [orderConfirmed, setOrderConfirmed] = useState(false);

    useEffect(() => {
        setHydrated(true);
    }, []);

    useEffect(() => {
        // Rediriger si le panier est vide (sauf si commande confirmée)
        if (hydrated && items.length === 0 && !orderConfirmed) {
            router.push('/cart');
        }
    }, [hydrated, items.length, orderConfirmed, router]);

    const totalPrice = hydrated ? getTotalPrice() : 0;
    const shippingCost =
        checkoutData.shippingMethod === 'express' ? 9.99 :
            checkoutData.shippingMethod === 'priority' ? 14.99 :
                totalPrice >= 50 ? 0 : 4.99;
    const finalTotal = totalPrice + shippingCost;

    const updateCheckoutData = (data: Partial<CheckoutData>) => {
        setCheckoutData((prev) => ({ ...prev, ...data }));
    };

    const goToNextStep = () => {
        const currentIndex = STEPS.findIndex((s) => s.id === currentStep);
        if (currentIndex < STEPS.length - 1) {
            setCurrentStep(STEPS[currentIndex + 1].id);
        }
    };

    const goToPreviousStep = () => {
        const currentIndex = STEPS.findIndex((s) => s.id === currentStep);
        if (currentIndex > 0) {
            setCurrentStep(STEPS[currentIndex - 1].id);
        }
    };

    const goToStep = (step: CheckoutStep) => {
        // Permettre de revenir aux étapes précédentes
        const targetIndex = STEPS.findIndex((s) => s.id === step);
        const currentIndex = STEPS.findIndex((s) => s.id === currentStep);
        if (targetIndex <= currentIndex) {
            setCurrentStep(step);
        }
    };

    const confirmOrder = () => {
        console.log('🎉 Order confirmed!', checkoutData);
        setOrderConfirmed(true);
        // Vider le panier après confirmation
        setTimeout(() => {
            clearCart();
        }, 2000);
    };

    if (!hydrated) {
        return (
            <div className={styles.loading}>
                <p>Chargement...</p>
            </div>
        );
    }

    return (
        <div className={styles.checkoutContainer}>
            {/* Indicateur d'étapes */}
            <div className={styles.stepsIndicator}>
                {STEPS.map((step, index) => (
                    <div key={step.id} className={styles.stepIndicatorWrapper}>
                        <button
                            className={`${styles.stepIndicator} ${step.id === currentStep ? styles.active : ''
                                } ${STEPS.findIndex((s) => s.id === step.id) <
                                    STEPS.findIndex((s) => s.id === currentStep)
                                    ? styles.completed
                                    : ''
                                }`}
                            onClick={() => goToStep(step.id)}
                            disabled={
                                STEPS.findIndex((s) => s.id === step.id) >
                                STEPS.findIndex((s) => s.id === currentStep)
                            }
                        >
                            <span className={styles.stepNumber}>{step.number}</span>
                            <span className={styles.stepLabel}>{step.label}</span>
                        </button>
                        {index < STEPS.length - 1 && <div className={styles.stepConnector} />}
                    </div>
                ))}
            </div>

            {/* Contenu des étapes */}
            <div className={styles.checkoutContent}>
                <div className={styles.stepContent}>
                    {currentStep === 'address' && (
                        <AddressStep
                            data={checkoutData}
                            onUpdate={updateCheckoutData}
                            onNext={goToNextStep}
                        />
                    )}
                    {currentStep === 'shipping' && (
                        <ShippingStep
                            data={checkoutData}
                            onUpdate={updateCheckoutData}
                            onNext={goToNextStep}
                            onBack={goToPreviousStep}
                        />
                    )}
                    {currentStep === 'payment' && (
                        <PaymentStep
                            data={checkoutData}
                            onUpdate={updateCheckoutData}
                            onNext={goToNextStep}
                            onBack={goToPreviousStep}
                        />
                    )}
                    {currentStep === 'confirmation' && (
                        <ConfirmationStep
                            data={checkoutData}
                            items={items}
                            totalPrice={totalPrice}
                            shippingCost={shippingCost}
                            finalTotal={finalTotal}
                            onConfirm={confirmOrder}
                            onBack={goToPreviousStep}
                            orderConfirmed={orderConfirmed}
                        />
                    )}
                </div>

                {/* Résumé de commande (sidebar) */}
                {currentStep !== 'confirmation' && (
                    <aside className={styles.orderSummary}>
                        <h2 className={styles.summaryTitle}>Récapitulatif</h2>

                        <div className={styles.summaryItems}>
                            {items.slice(0, 3).map((item) => (
                                <div key={item.product.id} className={styles.summaryItem}>
                                    <div className={styles.summaryItemInfo}>
                                        <span className={styles.summaryItemName}>
                                            {item.product.name}
                                        </span>
                                        <span className={styles.summaryItemQty}>x{item.quantity}</span>
                                    </div>
                                    <span className={styles.summaryItemPrice}>
                                        {(item.product.price * item.quantity).toFixed(2)} €
                                    </span>
                                </div>
                            ))}
                            {items.length > 3 && (
                                <p className={styles.moreItems}>
                                    +{items.length - 3} autre{items.length - 3 > 1 ? 's' : ''} article{items.length - 3 > 1 ? 's' : ''}
                                </p>
                            )}
                        </div>

                        <div className={styles.summaryTotals}>
                            <div className={styles.summaryRow}>
                                <span>Sous-total</span>
                                <span>{totalPrice.toFixed(2)} €</span>
                            </div>
                            <div className={styles.summaryRow}>
                                <span>Livraison</span>
                                <span>{shippingCost === 0 ? 'Gratuite' : `${shippingCost.toFixed(2)} €`}</span>
                            </div>
                            <div className={styles.summaryDivider} />
                            <div className={`${styles.summaryRow} ${styles.summaryTotal}`}>
                                <span>Total</span>
                                <span className={styles.totalAmount}>{finalTotal.toFixed(2)} €</span>
                            </div>
                        </div>
                    </aside>
                )}
            </div>
        </div>
    );
}
