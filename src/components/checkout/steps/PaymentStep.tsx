'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import styles from './Steps.module.css';

interface PaymentStepProps {
    data: any;
    onUpdate: (data: any) => void;
    onNext: () => void;
    onBack: () => void;
}

export function PaymentStep({ data, onUpdate, onNext, onBack }: PaymentStepProps) {
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (data.paymentMethod === 'card') {
            if (!data.cardNumber || data.cardNumber.replace(/\s/g, '').length !== 16) {
                newErrors.cardNumber = 'Numéro de carte invalide';
            }
            if (!data.cardExpiry || !/^\d{2}\/\d{2}$/.test(data.cardExpiry)) {
                newErrors.cardExpiry = 'Date invalide (MM/AA)';
            }
            if (!data.cardCvc || data.cardCvc.length !== 3) {
                newErrors.cardCvc = 'CVC invalide';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            onNext();
        }
    };

    const formatCardNumber = (value: string) => {
        const cleaned = value.replace(/\s/g, '');
        const chunks = cleaned.match(/.{1,4}/g) || [];
        return chunks.join(' ').substr(0, 19);
    };

    const formatExpiry = (value: string) => {
        const cleaned = value.replace(/\D/g, '');
        if (cleaned.length >= 2) {
            return cleaned.substr(0, 2) + '/' + cleaned.substr(2, 2);
        }
        return cleaned;
    };

    return (
        <form onSubmit={handleSubmit} className={styles.stepForm}>
            <h2 className={styles.stepTitle}>Paiement</h2>
            <p className={styles.stepDescription}>
                Choisissez votre mode de paiement et finalisez votre commande
            </p>

            {/* Méthodes de paiement */}
            <div className={styles.paymentMethods}>
                <label className={`${styles.paymentMethod} ${data.paymentMethod === 'card' ? styles.selected : ''}`}>
                    <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={data.paymentMethod === 'card'}
                        onChange={(e) => onUpdate({ paymentMethod: e.target.value })}
                        className={styles.radio}
                    />
                    <div className={styles.paymentMethodContent}>
                        <div className={styles.paymentMethodIcon}>💳</div>
                        <div>
                            <strong>Carte bancaire</strong>
                            <p className={styles.paymentMethodDesc}>Visa, Mastercard, Amex</p>
                        </div>
                    </div>
                </label>

                <label className={`${styles.paymentMethod} ${data.paymentMethod === 'paypal' ? styles.selected : ''}`}>
                    <input
                        type="radio"
                        name="paymentMethod"
                        value="paypal"
                        checked={data.paymentMethod === 'paypal'}
                        onChange={(e) => onUpdate({ paymentMethod: e.target.value })}
                        className={styles.radio}
                    />
                    <div className={styles.paymentMethodContent}>
                        <div className={styles.paymentMethodIcon}>🅿️</div>
                        <div>
                            <strong>PayPal</strong>
                            <p className={styles.paymentMethodDesc}>Paiement sécurisé</p>
                        </div>
                    </div>
                </label>

                <label className={`${styles.paymentMethod} ${data.paymentMethod === 'transfer' ? styles.selected : ''}`}>
                    <input
                        type="radio"
                        name="paymentMethod"
                        value="transfer"
                        checked={data.paymentMethod === 'transfer'}
                        onChange={(e) => onUpdate({ paymentMethod: e.target.value })}
                        className={styles.radio}
                    />
                    <div className={styles.paymentMethodContent}>
                        <div className={styles.paymentMethodIcon}>🏦</div>
                        <div>
                            <strong>Virement bancaire</strong>
                            <p className={styles.paymentMethodDesc}>Sous 2-3 jours</p>
                        </div>
                    </div>
                </label>
            </div>

            {/* Formulaire carte bancaire */}
            {data.paymentMethod === 'card' && (
                <div className={styles.cardForm}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>
                            Numéro de carte <span className={styles.required}>*</span>
                        </label>
                        <input
                            type="text"
                            className={`${styles.input} ${errors.cardNumber ? styles.error : ''}`}
                            value={data.cardNumber || ''}
                            onChange={(e) => onUpdate({ cardNumber: formatCardNumber(e.target.value) })}
                            placeholder="1234 5678 9012 3456"
                            maxLength={19}
                        />
                        {errors.cardNumber && <span className={styles.errorText}>{errors.cardNumber}</span>}
                    </div>

                    <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>
                                Date d'expiration <span className={styles.required}>*</span>
                            </label>
                            <input
                                type="text"
                                className={`${styles.input} ${errors.cardExpiry ? styles.error : ''}`}
                                value={data.cardExpiry || ''}
                                onChange={(e) => onUpdate({ cardExpiry: formatExpiry(e.target.value) })}
                                placeholder="MM/AA"
                                maxLength={5}
                            />
                            {errors.cardExpiry && <span className={styles.errorText}>{errors.cardExpiry}</span>}
                        </div>

                        <div className={styles.formGroup}>
                            <label className={styles.label}>
                                CVC <span className={styles.required}>*</span>
                            </label>
                            <input
                                type="text"
                                className={`${styles.input} ${errors.cardCvc ? styles.error : ''}`}
                                value={data.cardCvc || ''}
                                onChange={(e) => onUpdate({ cardCvc: e.target.value.replace(/\D/g, '').substr(0, 3) })}
                                placeholder="123"
                                maxLength={3}
                            />
                            {errors.cardCvc && <span className={styles.errorText}>{errors.cardCvc}</span>}
                        </div>
                    </div>
                </div>
            )}

            {data.paymentMethod === 'paypal' && (
                <div className={styles.paymentInfo}>
                    <p>Vous serez redirigé vers PayPal pour finaliser votre paiement de manière sécurisée.</p>
                </div>
            )}

            {data.paymentMethod === 'transfer' && (
                <div className={styles.paymentInfo}>
                    <p>Vous recevrez les coordonnées bancaires par email pour effectuer le virement.</p>
                    <p className={styles.infoNote}>⏱️ Votre commande sera traitée dès réception du paiement.</p>
                </div>
            )}

            <div className={styles.securePayment}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <span>Paiement 100% sécurisé</span>
            </div>

            <div className={styles.formActions}>
                <Button type="button" variant="outline" size="lg" onClick={onBack}>
                    ← Retour
                </Button>
                <Button type="submit" size="lg">
                    Voir le récapitulatif →
                </Button>
            </div>
        </form>
    );
}
