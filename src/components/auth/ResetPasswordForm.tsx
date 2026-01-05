'use client';

import { useState, FormEvent, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui';
import styles from './AuthForm.module.css';

export function ResetPasswordForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const token = searchParams.get('token');

    const [formData, setFormData] = useState({
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [isValidToken, setIsValidToken] = useState(true);

    useEffect(() => {
        // Vérifier si le token est présent
        if (!token) {
            setIsValidToken(false);
        }
        // En production, vous feriez une requête API pour vérifier la validité du token
    }, [token]);

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.password) {
            newErrors.password = 'Le mot de passe est requis';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Le mot de passe doit contenir au moins 8 caractères';
        } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
            newErrors.password = 'Le mot de passe doit contenir une majuscule, une minuscule et un chiffre';
        }

        if (!formData.confirmPassword) {
            newErrors.confirmPassword = 'Veuillez confirmer le mot de passe';
        } else if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Les mots de passe ne correspondent pas';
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

            // Simuler la réinitialisation réussie
            setIsSuccess(true);

            // Rediriger vers la connexion après 3 secondes
            setTimeout(() => {
                router.push('/login');
            }, 3000);
        } catch (error) {
            setErrors({ submit: 'Une erreur est survenue. Veuillez réessayer.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [field]: e.target.value });
        if (errors[field]) {
            setErrors({ ...errors, [field]: '' });
        }
    };

    const getPasswordStrength = () => {
        const password = formData.password;
        if (!password) return { strength: 0, label: '', color: '' };

        let strength = 0;
        if (password.length >= 8) strength++;
        if (password.length >= 12) strength++;
        if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
        if (/\d/.test(password)) strength++;
        if (/[^a-zA-Z0-9]/.test(password)) strength++;

        if (strength <= 2) return { strength, label: 'Faible', color: '#ef4444' };
        if (strength <= 3) return { strength, label: 'Moyen', color: '#f59e0b' };
        return { strength, label: 'Fort', color: '#10b981' };
    };

    const passwordStrength = getPasswordStrength();

    // Token invalide ou manquant
    if (!isValidToken) {
        return (
            <div className={styles.authContainer}>
                <div className={styles.authCard}>
                    <div className={styles.authHeader}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>⚠️</div>
                        <h1 className={styles.authTitle}>Lien invalide</h1>
                        <p className={styles.authSubtitle}>
                            Ce lien de réinitialisation est invalide ou a expiré.
                        </p>
                    </div>

                    <div className={styles.authForm}>
                        <div className={styles.errorAlert}>
                            <span className={styles.errorIcon}>⚠️</span>
                            <div>
                                <p style={{ margin: 0, fontWeight: 500 }}>Lien non valide</p>
                                <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', opacity: 0.8 }}>
                                    Les liens de réinitialisation expirent après 1 heure.
                                </p>
                            </div>
                        </div>

                        <Link href="/forgot-password">
                            <Button variant="primary" size="lg" style={{ width: '100%' }}>
                                Demander un nouveau lien
                            </Button>
                        </Link>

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

    // Réinitialisation réussie
    if (isSuccess) {
        return (
            <div className={styles.authContainer}>
                <div className={styles.authCard}>
                    <div className={styles.authHeader}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                        <h1 className={styles.authTitle}>Mot de passe réinitialisé !</h1>
                        <p className={styles.authSubtitle}>
                            Votre mot de passe a été modifié avec succès.
                        </p>
                    </div>

                    <div className={styles.authForm}>
                        <div className={styles.successAlert}>
                            <span className={styles.successIcon}>✓</span>
                            <div>
                                <p style={{ margin: 0, fontWeight: 500 }}>Succès</p>
                                <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', opacity: 0.8 }}>
                                    Vous allez être redirigé vers la page de connexion...
                                </p>
                            </div>
                        </div>

                        <Link href="/login">
                            <Button variant="primary" size="lg" style={{ width: '100%' }}>
                                Se connecter maintenant
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    // Formulaire de réinitialisation
    return (
        <div className={styles.authContainer}>
            <div className={styles.authCard}>
                <div className={styles.authHeader}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔑</div>
                    <h1 className={styles.authTitle}>Nouveau mot de passe</h1>
                    <p className={styles.authSubtitle}>
                        Choisissez un nouveau mot de passe sécurisé pour votre compte.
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
                        <label htmlFor="password" className={styles.label}>
                            Nouveau mot de passe
                        </label>
                        <input
                            id="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange('password')}
                            className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                            placeholder="••••••••"
                            disabled={isLoading}
                            autoComplete="new-password"
                            autoFocus
                        />
                        {formData.password && (
                            <div className={styles.passwordStrength}>
                                <div className={styles.passwordStrengthBar}>
                                    <div
                                        className={styles.passwordStrengthFill}
                                        style={{
                                            width: `${(passwordStrength.strength / 5) * 100}%`,
                                            backgroundColor: passwordStrength.color,
                                        }}
                                    />
                                </div>
                                <span
                                    className={styles.passwordStrengthLabel}
                                    style={{ color: passwordStrength.color }}
                                >
                                    {passwordStrength.label}
                                </span>
                            </div>
                        )}
                        {errors.password && (
                            <span className={styles.errorText}>{errors.password}</span>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="confirmPassword" className={styles.label}>
                            Confirmer le mot de passe
                        </label>
                        <input
                            id="confirmPassword"
                            type="password"
                            value={formData.confirmPassword}
                            onChange={handleChange('confirmPassword')}
                            className={`${styles.input} ${errors.confirmPassword ? styles.inputError : ''}`}
                            placeholder="••••••••"
                            disabled={isLoading}
                            autoComplete="new-password"
                        />
                        {errors.confirmPassword && (
                            <span className={styles.errorText}>{errors.confirmPassword}</span>
                        )}
                    </div>

                    <div className={styles.infoBox}>
                        <p style={{ margin: 0, fontSize: '0.875rem', fontWeight: 500 }}>
                            Votre mot de passe doit contenir :
                        </p>
                        <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.25rem', fontSize: '0.875rem' }}>
                            <li>Au moins 8 caractères</li>
                            <li>Une lettre majuscule</li>
                            <li>Une lettre minuscule</li>
                            <li>Un chiffre</li>
                        </ul>
                    </div>

                    <Button
                        type="submit"
                        size="lg"
                        disabled={isLoading}
                        className={styles.submitButton}
                    >
                        {isLoading ? 'Réinitialisation...' : 'Réinitialiser le mot de passe'}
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
