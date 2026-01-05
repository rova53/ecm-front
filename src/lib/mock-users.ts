/**
 * Comptes de test pour le développement
 */

export interface MockUser {
    id: string;
    email: string;
    password: string;
    name: string;
    avatar?: string;
}

export const MOCK_USERS: MockUser[] = [
    {
        id: '1',
        email: 'test@example.com',
        password: 'Test123',
        name: 'Jean Dupont',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    },
    {
        id: '2',
        email: 'admin@example.com',
        password: 'Admin123',
        name: 'Marie Admin',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    },
    {
        id: '3',
        email: 'demo@example.com',
        password: 'Demo123',
        name: 'Pierre Demo',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    },
];

/**
 * Valide les identifiants d'un utilisateur
 */
export function validateCredentials(email: string, password: string): MockUser | null {
    const user = MOCK_USERS.find(
        (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    return user || null;
}

/**
 * Vérifie si un email existe déjà
 */
export function emailExists(email: string): boolean {
    return MOCK_USERS.some((u) => u.email.toLowerCase() === email.toLowerCase());
}
