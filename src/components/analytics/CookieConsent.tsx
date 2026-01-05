'use client';

import { useState, useEffect } from 'react';
import { useAnalytics } from '@/contexts/AnalyticsContext';
import styles from './CookieConsent.module.css';

export function CookieConsent() {
    const { consent, updateConsent } = useAnalytics();
    const [isVisible, setIsVisible] = useState(false);
    const [showDetails, setShowDetails] = useState(false);
    const [preferences, setPreferences] = useState({
        analytics: true,
        marketing: false,
        preferences: true,
    });

    useEffect(() => {
        // Afficher la bannière si pas de consentement
        if (!consent) {
            setIsVisible(true);
        }
    }, [consent]);

    const handleAcceptAll = () => {
        updateConsent({
            analytics: true,
            marketing: true,
            preferences: true,
            timestamp: Date.now(),
        });
        setIsVisible(false);
    };

    const handleRejectAll = () => {
        updateConsent({
            analytics: false,
            marketing: false,
            preferences: false,
            timestamp: Date.now(),
        });
        setIsVisible(false);
    };

    const handleSavePreferences = () => {
        updateConsent({
            ...preferences,
            timestamp: Date.now(),
        });
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className={styles.overlay}>
            <div className={styles.banner}>
                <div className={styles.content}>
                    <h2 className={styles.title}>Gestion des cookies</h2>
                    <p className={styles.description}>
                        Nous utilisons des cookies pour améliorer votre
                        expérience, analyser notre trafic et personnaliser le
                        contenu. Vous pouvez accepter tous les cookies ou
                        gérer vos préférences.
                    </p>

                    {showDetails && (
                        <div className={styles.details}>
                            <div className={styles.option}>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={true}
                                        disabled
                                    />
                                    <span>
                                        <strong>Cookies essentiels</strong>
                                        <br />
                                        Nécessaires au fonctionnement du site
                                    </span>
                                </label>
                            </div>

                            <div className={styles.option}>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={preferences.analytics}
                                        onChange={(e) =>
                                            setPreferences({
                                                ...preferences,
                                                analytics: e.target.checked,
                                            })
                                        }
                                    />
                                    <span>
                                        <strong>Cookies analytiques</strong>
                                        <br />
                                        Nous aident à comprendre comment vous
                                        utilisez notre site
                                    </span>
                                </label>
                            </div>

                            <div className={styles.option}>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={preferences.marketing}
                                        onChange={(e) =>
                                            setPreferences({
                                                ...preferences,
                                                marketing: e.target.checked,
                                            })
                                        }
                                    />
                                    <span>
                                        <strong>Cookies marketing</strong>
                                        <br />
                                        Utilisés pour afficher des publicités
                                        pertinentes
                                    </span>
                                </label>
                            </div>

                            <div className={styles.option}>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={preferences.preferences}
                                        onChange={(e) =>
                                            setPreferences({
                                                ...preferences,
                                                preferences: e.target.checked,
                                            })
                                        }
                                    />
                                    <span>
                                        <strong>Cookies de préférences</strong>
                                        <br />
                                        Mémorisent vos préférences (langue,
                                        région, etc.)
                                    </span>
                                </label>
                            </div>
                        </div>
                    )}

                    <div className={styles.actions}>
                        {!showDetails ? (
                            <>
                                <button
                                    onClick={handleRejectAll}
                                    className={styles.buttonSecondary}
                                >
                                    Tout refuser
                                </button>
                                <button
                                    onClick={() => setShowDetails(true)}
                                    className={styles.buttonSecondary}
                                >
                                    Personnaliser
                                </button>
                                <button
                                    onClick={handleAcceptAll}
                                    className={styles.buttonPrimary}
                                >
                                    Tout accepter
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => setShowDetails(false)}
                                    className={styles.buttonSecondary}
                                >
                                    Retour
                                </button>
                                <button
                                    onClick={handleSavePreferences}
                                    className={styles.buttonPrimary}
                                >
                                    Enregistrer mes préférences
                                </button>
                            </>
                        )}
                    </div>

                    <p className={styles.privacy}>
                        En savoir plus sur notre{' '}
                        <a href="/privacy" className={styles.link}>
                            politique de confidentialité
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
