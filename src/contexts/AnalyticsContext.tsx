'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { analyticsService } from '@/services/analytics/base.analytics';
import { GA4Provider } from '@/services/analytics/ga4.provider';
import { CookieConsent } from '@/types/analytics.types';

interface AnalyticsContextType {
    consent: CookieConsent | null;
    updateConsent: (consent: CookieConsent) => void;
    hasConsent: boolean;
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(
    undefined
);

interface AnalyticsProviderProps {
    children: React.ReactNode;
    measurementId: string;
    debug?: boolean;
}

export function AnalyticsProvider({
    children,
    measurementId,
    debug = false,
}: AnalyticsProviderProps) {
    const [consent, setConsent] = useState<CookieConsent | null>(null);

    useEffect(() => {
        // Initialiser le service analytics
        const ga4Provider = new GA4Provider();
        analyticsService.initialize(ga4Provider, {
            enabled: true,
            measurementId,
            debug,
            cookieConsent: true,
            anonymizeIp: true,
        });

        // Charger le consentement sauvegardé
        const savedConsent = loadSavedConsent();
        if (savedConsent) {
            setConsent(savedConsent);
        }
    }, [measurementId, debug]);

    const updateConsent = (newConsent: CookieConsent) => {
        setConsent(newConsent);
        analyticsService.updateConsent(newConsent);
    };

    const hasConsent = consent?.analytics ?? false;

    return (
        <AnalyticsContext.Provider
            value={{ consent, updateConsent, hasConsent }}
        >
            {children}
        </AnalyticsContext.Provider>
    );
}

export function useAnalytics() {
    const context = useContext(AnalyticsContext);
    if (!context) {
        throw new Error(
            'useAnalytics must be used within AnalyticsProvider'
        );
    }
    return context;
}

function loadSavedConsent(): CookieConsent | null {
    if (typeof window === 'undefined') return null;

    const saved = localStorage.getItem('cookie_consent');
    if (saved) {
        try {
            return JSON.parse(saved);
        } catch {
            return null;
        }
    }
    return null;
}
