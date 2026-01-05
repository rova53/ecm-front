'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { useAuthStore } from '@/store/auth.store';
import { emailExists } from '@/lib/mock-users';
import styles from './AuthForm.module.css';

export function RegisterForm() {
    const router = useRouter();
    const { login } = useAuthStore();

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [acceptTerms, setAcceptTerms] = useState(false);

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.name) {
            newErrors.name = 'Le nom est requis';
        } else if (formData.name.length < 2) {
            newErrors.name = 'Le nom doit contenir au moins 2 caractères';
        }

        if (!formData.email) {
            newErrors.email = 'L\'email est requis';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Format d\'email invalide';
        } else if (emailExists(formData.email)) {
            newErrors.email = 'Cet email est déjà utilisé. Utilisez un autre email ou connectez-vous.';
        }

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

        if (!acceptTerms) {
            newErrors.terms = 'Vous devez accepter les conditions générales';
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

            // Simuler une inscription réussie
            const mockUser = {
                id: Date.now().toString(),
                email: formData.email,
                name: formData.name,
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name)}&background=3b82f6&color=fff`,
            };

            login(mockUser);

            // Redirection vers le compte
            router.push('/account');
        } catch (error) {
            setErrors({ submit: 'Une erreur est survenue. Veuillez réessayer.' });
        } finally {
            setIsLoading(false);
        }
    };

    const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [field]: e.target.value });
        // Effacer l'erreur du champ lors de la modification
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

    return (
        <div className={styles.authContainer}>
            <div className={styles.authCard}>
                <div className={styles.authHeader}>
                    <h1 className={styles.authTitle}>Créer un compte</h1>
                    <p className={styles.authSubtitle}>
                        Rejoignez-nous pour profiter de tous nos avantages.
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
                        <label htmlFor="name" className={styles.label}>
                            Nom complet
                        </label>
                        <input
                            id="name"
                            type="text"
                            value={formData.name}
                            onChange={handleChange('name')}
                            className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                            placeholder="John Doe"
                            disabled={isLoading}
                            autoComplete="name"
                        />
                        {errors.name && (
                            <span className={styles.errorText}>{errors.name}</span>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="email" className={styles.label}>
                            Adresse email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={handleChange('email')}
                            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                            placeholder="votre@email.com"
                            disabled={isLoading}
                            autoComplete="email"
                        />
                        {errors.email && (
                            <span className={styles.errorText}>{errors.email}</span>
                        )}
                    </div>

                    <div className={styles.formGroup}>
                        <label htmlFor="password" className={styles.label}>
                            Mot de passe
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

                    <div className={styles.checkboxGroup}>
                        <label className={styles.checkboxLabel}>
                            <input
                                type="checkbox"
                                checked={acceptTerms}
                                onChange={(e) => {
                                    setAcceptTerms(e.target.checked);
                                    if (errors.terms) {
                                        setErrors({ ...errors, terms: '' });
                                    }
                                }}
                                className={styles.checkbox}
                                disabled={isLoading}
                            />
                            <span>
                                J&apos;accepte les{' '}
                                <Link href="/terms" className={styles.termsLink} target="_blank">
                                    conditions générales
                                </Link>{' '}
                                et la{' '}
                                <Link href="/privacy" className={styles.termsLink} target="_blank">
                                    politique de confidentialité
                                </Link>
                            </span>
                        </label>
                        {errors.terms && (
                            <span className={styles.errorText}>{errors.terms}</span>
                        )}
                    </div>

                    <Button
                        type="submit"
                        size="lg"
                        disabled={isLoading}
                        className={styles.submitButton}
                    >
                        {isLoading ? 'Création du compte...' : 'Créer mon compte'}
                    </Button>

                    <div className={styles.divider}>
                        <span>ou</span>
                    </div>

                    <div className={styles.socialButtons}>
                        <button type="button" className={styles.socialButton} disabled={isLoading}>
                            <svg className={styles.socialIcon} viewBox="0 0 24 24">
                                <path
                                    fill="currentColor"
                                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                                />
                                <path
                                    fill="currentColor"
                                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                                />
                                <path
                                    fill="currentColor"
                                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                                />
                                <path
                                    fill="currentColor"
                                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                                />
                            </svg>
                            Continuer avec Google
                        </button>
                    </div>
                </form>

                <div className={styles.authFooter}>
                    <p>
                        Vous avez déjà un compte ?{' '}
                        <Link href="/login" className={styles.authLink}>
                            Se connecter
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
