import { create } from 'zustand';
import { persist, createJSONStorage, devtools } from 'zustand/middleware';

export interface User {
    id: string;
    email: string;
    name: string;
    avatar?: string;
    role?: 'customer' | 'admin';
    createdAt?: string;
    lastLogin?: string;
}

export interface Session {
    token?: string;
    refreshToken?: string;
    expiresAt?: number;
    createdAt: number;
}

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    session: Session | null;
    isLoading: boolean;
    error: string | null;

    // Actions principales
    login: (user: User, token?: string, refreshToken?: string, expiresIn?: number) => void;
    logout: () => void;
    updateUser: (user: Partial<User>) => void;

    // Gestion de session
    setSession: (session: Session) => void;
    getSession: () => Session | null;
    isSessionValid: () => boolean;
    refreshSession: () => Promise<boolean>;

    // États de chargement
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;

    // Utilitaires
    hasRole: (role: 'customer' | 'admin') => boolean;
    getInitials: () => string;
}

export const useAuthStore = create<AuthState>()(
    devtools(
        persist(
            (set, get) => ({
                user: null,
                isAuthenticated: false,
                session: null,
                isLoading: false,
                error: null,

                login: (user, token, refreshToken, expiresIn = 3600) => {
                    const now = Date.now();
                    const session: Session = {
                        token,
                        refreshToken,
                        expiresAt: now + expiresIn * 1000,
                        createdAt: now,
                    };

                    set(
                        {
                            user: {
                                ...user,
                                lastLogin: new Date().toISOString(),
                            },
                            isAuthenticated: true,
                            session,
                            error: null,
                        },
                        false,
                        'auth/login'
                    );

                    // Créer le cookie d'authentification
                    if (typeof document !== 'undefined' && token) {
                        document.cookie = `auth_token=${token}; path=/; max-age=${expiresIn}`;
                    }
                },

                logout: () => {
                    // Supprimer le cookie
                    if (typeof document !== 'undefined') {
                        document.cookie = 'auth_token=; path=/; max-age=0';
                    }

                    set(
                        {
                            user: null,
                            isAuthenticated: false,
                            session: null,
                            error: null,
                        },
                        false,
                        'auth/logout'
                    );
                },

                updateUser: (userData) => {
                    set(
                        (state) => ({
                            user: state.user ? { ...state.user, ...userData } : null,
                        }),
                        false,
                        'auth/updateUser'
                    );
                },

                setSession: (session) => {
                    set({ session }, false, 'auth/setSession');
                },

                getSession: () => {
                    return get().session;
                },

                isSessionValid: () => {
                    const { session } = get();
                    if (!session || !session.expiresAt) {
                        return false;
                    }
                    return Date.now() < session.expiresAt;
                },

                refreshSession: async () => {
                    const { session } = get();

                    if (!session || !session.refreshToken) {
                        return false;
                    }

                    try {
                        set({ isLoading: true }, false, 'auth/refreshSession/start');

                        // TODO: Appeler l'API pour rafraîchir le token
                        // const response = await apiClient.post('/auth/refresh', {
                        //     refreshToken: session.refreshToken,
                        // });

                        // Pour l'instant, simuler un succès
                        const newSession: Session = {
                            ...session,
                            expiresAt: Date.now() + 3600 * 1000, // 1 heure
                        };

                        set(
                            {
                                session: newSession,
                                isLoading: false,
                            },
                            false,
                            'auth/refreshSession/success'
                        );

                        return true;
                    } catch (error) {
                        set(
                            {
                                isLoading: false,
                                error: 'Échec du rafraîchissement de la session',
                            },
                            false,
                            'auth/refreshSession/error'
                        );
                        return false;
                    }
                },

                setLoading: (loading) => {
                    set({ isLoading: loading }, false, 'auth/setLoading');
                },

                setError: (error) => {
                    set({ error }, false, 'auth/setError');
                },

                hasRole: (role) => {
                    const { user } = get();
                    return user?.role === role;
                },

                getInitials: () => {
                    const { user } = get();
                    if (!user) return '';

                    const names = user.name.split(' ');
                    if (names.length >= 2) {
                        return `${names[0][0]}${names[1][0]}`.toUpperCase();
                    }
                    return user.name.substring(0, 2).toUpperCase();
                },
            }),
            {
                name: 'auth-storage',
                storage: createJSONStorage(() => localStorage),
                // Ne persister que certains champs sensibles
                partialize: (state) => ({
                    user: state.user,
                    isAuthenticated: state.isAuthenticated,
                    session: state.session
                        ? {
                            // Ne pas persister le token complet en production
                            expiresAt: state.session.expiresAt,
                            createdAt: state.session.createdAt,
                        }
                        : null,
                }),
            }
        ),
        {
            name: 'AuthStore',
            enabled: process.env.NODE_ENV === 'development',
        }
    )
);

// Vérifier automatiquement la session toutes les minutes
if (typeof window !== 'undefined') {
    setInterval(() => {
        const { isAuthenticated, isSessionValid, logout } = useAuthStore.getState();

        if (isAuthenticated && !isSessionValid()) {
            console.warn('Session expirée, déconnexion automatique');
            logout();
        }
    }, 60 * 1000);
}
