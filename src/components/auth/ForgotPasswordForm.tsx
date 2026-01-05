'use client';

import { useState, FormEvent } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import styles from './AuthForm.module.css';

export function ForgotPasswordForm() {
    const [email, setEmail] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!email) {
            newErrors.email = 'L\'email est requis';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = 'Format d\'email invalide';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsLoading(true);

        try {
            // Simulation d'une requête API
            await new Promise((resolve) => setTimeout(resolve, 1500));

            // Simuler l'envoi réussi
            setIsSuccess(true);
        } catch (error) {
            setErrors({ submit: 'Une erreur est survenue. Veuillez réessayer.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value);
        if (errors.email) {
            setErrors({ ...errors, email: '' });
        }
    };

    if (isSuccess) {
        return (
            <div className={styles.authContainer}>
                <div className={styles.authCard}>
                    <div className={styles.authHeader}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📧</div>
                        <h1 className={styles.authTitle}>Email envoyé !</h1>
                        <p className={styles.authSubtitle}>
                            Si un compte existe avec l&apos;adresse <strong>{email}</strong>,
                            vous recevrez un email avec les instructions pour réinitialiser votre mot de passe.
                        </p>
                    </div>

                    <div className={styles.authForm}>
                        <div className={styles.successAlert}>
                            <span className={styles.successIcon}>✓</span>
                            <div>
                                <p style={{ margin: 0, fontWeight: 500 }}>Vérifiez votre boîte mail</p>
                                <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', opacity: 0.8 }}>
                                    Le lien de réinitialisation est valide pendant 1 heure.
                                </p>
                            </div>
                        </div>

                        <div className={styles.infoBox}>
                            <p style={{ margin: 0, fontSize: '0.875rem' }}>
                                <strong>Vous n&apos;avez pas reçu l&apos;email ?</strong>
                            </p>
                            <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
                                <li>Vérifiez votre dossier spam/courrier indésirable</li>
                                <li>Assurez-vous d&apos;avoir saisi le bon email</li>
                                <li>Attendez quelques minutes et réessayez</li>
                            </ul>
                        </div>

                        <Link href="/login">
                            <Button variant="secondary" size="lg" style={{ width: '100%' }}>
                                Retour à la connexion
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.authContainer}>
            <div className={styles.authCard}>
                <div className={styles.authHeader}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔐</div>
                    <h1 className={styles.authTitle}>Mot de passe oublié ?</h1>
                    <p className={styles.authSubtitle}>
                        Pas de souci ! Entrez votre email et nous vous enverrons un lien
                        pour réinitialiser votre mot de passe.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className={styles.authForm}>
                    {errors.submit && (
                        <div className={styles.errorAlert}>
                            <span className={styles.errorIcon}>⚠️</span>
                            {errors.submit}
                        </div>
                    )}

                    <div className={styles.formGroup}>
                        <label htmlFor="email" className={styles.label}>
                            Adresse email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={handleChange}
                            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                            placeholder="votre@email.com"
                            disabled={isLoading}
                            autoComplete="email"
                            autoFocus
                        />
                        {errors.email && (
                            <span className={styles.errorText}>{errors.email}</span>
                        )}
                    </div>

                    <Button
                        type="submit"
                        size="lg"
                        disabled={isLoading}
                        className={styles.submitButton}
                    >
                        {isLoading ? 'Envoi en cours...' : 'Envoyer le lien de réinitialisation'}
                    </Button>

                    <div className={styles.authFooter} style={{ padding: 0, marginTop: '0.5rem' }}>
                        <p style={{ textAlign: 'center' }}>
                            <Link href="/login" className={styles.authLink}>
                                ← Retour à la connexion
                            </Link>
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
}
