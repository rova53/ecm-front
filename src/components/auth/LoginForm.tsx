'use client';

import { useState, FormEvent } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { useAuthStore } from '@/store/auth.store';
import { validateCredentials, MOCK_USERS } from '@/lib/mock-users';
import styles from './AuthForm.module.css';

export function LoginForm() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const { login } = useAuthStore();

    // Extraire la locale du pathname
    const locale = pathname.split('/')[1] || 'fr';

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const validateForm = (): boolean => {
        const newErrors: Record<string, string> = {};

        if (!formData.email) {
            newErrors.email = 'L\'email est requis';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Format d\'email invalide';
        }

        if (!formData.password) {
            newErrors.password = 'Le mot de passe est requis';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Le mot de passe doit contenir au moins 6 caractères';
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
            await new Promise((resolve) => setTimeout(resolve, 1000));

            // Valider les identifiants avec les comptes de test
            const user = validateCredentials(formData.email, formData.password);

            if (!user) {
                setErrors({ submit: 'Email ou mot de passe incorrect' });
                setIsLoading(false);
                return;
            }

            // Connexion réussie
            login({
                id: user.id,
                email: user.email,
                name: user.name,
                avatar: user.avatar,
            });

            // Créer le cookie d'authentification pour le middleware
            // Note: Pour une vraie app, utilisez un token JWT signé
            document.cookie = `auth_token=${user.id}; path=/; max-age=${60 * 60 * 24 * 7}`; // 7 jours

            // Redirection vers la page d'origine ou le compte avec la bonne locale
            let from = searchParams.get('from');

            // Si pas de paramètre 'from' ou si invalide, rediriger vers le compte
            if (!from || !from.startsWith('/')) {
                from = `/${locale}/account`;
            }

            console.log('Login successful, redirecting to:', from);
            router.push(from);
        } catch (error) {
            setErrors({ submit: 'Une erreur est survenue lors de la connexion' });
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

    return (
        <div className={styles.authContainer}>
            <div className={styles.authCard}>
                <div className={styles.authHeader}>
                    <h1 className={styles.authTitle}>Connexion</h1>
                    <p className={styles.authSubtitle}>
                        Bon retour parmi nous ! Connectez-vous pour continuer.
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
                        <div className={styles.labelRow}>
                            <label htmlFor="password" className={styles.label}>
                                Mot de passe
                            </label>
                            <Link href="/forgot-password" className={styles.forgotLink}>
                                Mot de passe oublié ?
                            </Link>
                        </div>
                        <input
                            id="password"
                            type="password"
                            value={formData.password}
                            onChange={handleChange('password')}
                            className={`${styles.input} ${errors.password ? styles.inputError : ''}`}
                            placeholder="••••••••"
                            disabled={isLoading}
                            autoComplete="current-password"
                        />
                        {errors.password && (
                            <span className={styles.errorText}>{errors.password}</span>
                        )}
                    </div>

                    <div className={styles.checkboxGroup}>
                        <label className={styles.checkboxLabel}>
                            <input
                                type="checkbox"
                                checked={rememberMe}
                                onChange={(e) => setRememberMe(e.target.checked)}
                                className={styles.checkbox}
                                disabled={isLoading}
                            />
                            <span>Se souvenir de moi</span>
                        </label>
                    </div>

                    <Button
                        type="submit"
                        size="lg"
                        disabled={isLoading}
                        className={styles.submitButton}
                    >
                        {isLoading ? 'Connexion...' : 'Se connecter'}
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
                    <div className={styles.testAccountsInfo}>
                        <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                            💡 <strong>Comptes de test :</strong>
                        </p>
                        <ul style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', margin: 0, paddingLeft: '1.5rem' }}>
                            {MOCK_USERS.map((user) => (
                                <li key={user.id}>
                                    <strong>{user.email}</strong> / {user.password}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <p style={{ marginTop: '1rem' }}>
                        Pas encore de compte ?{' '}
                        <Link href="/register" className={styles.authLink}>
                            Créer un compte
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
