/**
 * Configuration de l'application
 */

const config = {
    api: {
        baseUrl: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
        timeout: 10000,
    },
    app: {
        name: 'E-commerce',
        environment: process.env.NEXT_PUBLIC_APP_ENV || 'development',
    },
    features: {
        enableAnalytics: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true',
        enableChat: process.env.NEXT_PUBLIC_ENABLE_CHAT === 'true',
    },
} as const;

export default config;
