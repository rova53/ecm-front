'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { analyticsService } from '@/services/analytics/base.analytics';

/**
 * Hook pour tracker automatiquement les pages vues
 */
export function usePageTracking() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        if (pathname) {
            const url = `${pathname}${searchParams ? `?${searchParams}` : ''}`;

            analyticsService.trackPageView({
                page_title: document.title,
                page_location: window.location.href,
                page_path: url,
                page_referrer: document.referrer,
            });
        }
    }, [pathname, searchParams]);
}
