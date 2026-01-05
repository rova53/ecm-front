import { apiClient } from '@/lib/api-client';
import { BaseApiService, ApiResponse } from './api.service';
import { User } from '@/store/auth.store';

/**
 * Interfaces pour l'authentification
 */

export interface LoginCredentials {
    email: string;
    password: string;
    remember?: boolean;
}

export interface RegisterData {
    email: string;
    password: string;
    passwordConfirm: string;
    name: string;
    acceptTerms: boolean;
    newsletter?: boolean;
}

export interface AuthTokens {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
}

export interface AuthResponse {
    user: User;
    tokens: AuthTokens;
}

export interface ForgotPasswordData {
    email: string;
}

export interface ResetPasswordData {
    token: string;
    password: string;
    passwordConfirm: string;
}

export interface ChangePasswordData {
    currentPassword: string;
    newPassword: string;
    newPasswordConfirm: string;
}

export interface VerifyEmailData {
    token: string;
}

export interface ResendVerificationData {
    email: string;
}

export interface UpdateProfileData {
    name?: string;
    email?: string;
    avatar?: string;
    phone?: string;
    dateOfBirth?: string;
}

/**
 * Service d'authentification
 */
class AuthApiService extends BaseApiService<User> {
    constructor() {
        super('/auth', false); // Pas de cache pour les endpoints auth
    }

    /**
     * Connexion utilisateur
     */
    async login(credentials: LoginCredentials): Promise<AuthResponse> {
        const response = await apiClient.post<ApiResponse<AuthResponse>>(
            `${this.endpoint}/login`,
            credentials
        );
        return response.data;
    }

    /**
     * Inscription utilisateur
     */
    async register(data: RegisterData): Promise<AuthResponse> {
        const response = await apiClient.post<ApiResponse<AuthResponse>>(
            `${this.endpoint}/register`,
            data
        );
        return response.data;
    }

    /**
     * Déconnexion
     */
    async logout(): Promise<void> {
        await apiClient.post(`${this.endpoint}/logout`);
    }

    /**
     * Rafraîchir le token
     */
    async refreshToken(refreshToken: string): Promise<AuthTokens> {
        const response = await apiClient.post<ApiResponse<AuthTokens>>(
            `${this.endpoint}/refresh`,
            { refreshToken }
        );
        return response.data;
    }

    /**
     * Récupérer le profil utilisateur actuel
     */
    async getProfile(): Promise<User> {
        const response = await apiClient.get<ApiResponse<User>>(`${this.endpoint}/profile`);
        return response.data;
    }

    /**
     * Mettre à jour le profil utilisateur
     */
    async updateProfile(data: UpdateProfileData): Promise<User> {
        const response = await apiClient.put<ApiResponse<User>>(
            `${this.endpoint}/profile`,
            data
        );
        return response.data;
    }

    /**
     * Mot de passe oublié - Envoyer un email de réinitialisation
     */
    async forgotPassword(data: ForgotPasswordData): Promise<{ message: string }> {
        const response = await apiClient.post<ApiResponse<{ message: string }>>(
            `${this.endpoint}/forgot-password`,
            data
        );
        return response.data;
    }

    /**
     * Réinitialiser le mot de passe
     */
    async resetPassword(data: ResetPasswordData): Promise<{ message: string }> {
        const response = await apiClient.post<ApiResponse<{ message: string }>>(
            `${this.endpoint}/reset-password`,
            data
        );
        return response.data;
    }

    /**
     * Changer le mot de passe (utilisateur connecté)
     */
    async changePassword(data: ChangePasswordData): Promise<{ message: string }> {
        const response = await apiClient.post<ApiResponse<{ message: string }>>(
            `${this.endpoint}/change-password`,
            data
        );
        return response.data;
    }

    /**
     * Vérifier l'email avec un token
     */
    async verifyEmail(data: VerifyEmailData): Promise<{ message: string }> {
        const response = await apiClient.post<ApiResponse<{ message: string }>>(
            `${this.endpoint}/verify-email`,
            data
        );
        return response.data;
    }

    /**
     * Renvoyer l'email de vérification
     */
    async resendVerification(data: ResendVerificationData): Promise<{ message: string }> {
        const response = await apiClient.post<ApiResponse<{ message: string }>>(
            `${this.endpoint}/resend-verification`,
            data
        );
        return response.data;
    }

    /**
     * Vérifier si un email existe déjà
     */
    async checkEmailExists(email: string): Promise<boolean> {
        try {
            const response = await apiClient.get<ApiResponse<{ exists: boolean }>>(
                `${this.endpoint}/check-email`,
                { params: { email } }
            );
            return response.data.exists;
        } catch {
            return false;
        }
    }

    /**
     * Connexion sociale (Google, Facebook, etc.)
     */
    async socialLogin(
        provider: 'google' | 'facebook' | 'apple',
        token: string
    ): Promise<AuthResponse> {
        const response = await apiClient.post<ApiResponse<AuthResponse>>(
            `${this.endpoint}/social/${provider}`,
            { token }
        );
        return response.data;
    }

    /**
     * Activer l'authentification à deux facteurs
     */
    async enable2FA(): Promise<{ secret: string; qrCode: string }> {
        const response = await apiClient.post<ApiResponse<{ secret: string; qrCode: string }>>(
            `${this.endpoint}/2fa/enable`
        );
        return response.data;
    }

    /**
     * Vérifier le code 2FA
     */
    async verify2FA(code: string): Promise<{ message: string }> {
        const response = await apiClient.post<ApiResponse<{ message: string }>>(
            `${this.endpoint}/2fa/verify`,
            { code }
        );
        return response.data;
    }

    /**
     * Désactiver l'authentification à deux facteurs
     */
    async disable2FA(code: string): Promise<{ message: string }> {
        const response = await apiClient.post<ApiResponse<{ message: string }>>(
            `${this.endpoint}/2fa/disable`,
            { code }
        );
        return response.data;
    }

    /**
     * Supprimer le compte utilisateur
     */
    async deleteAccount(password: string): Promise<{ message: string }> {
        const response = await apiClient.post<ApiResponse<{ message: string }>>(
            `${this.endpoint}/delete-account`,
            { password }
        );
        return response.data;
    }
}

// Export singleton
export const authApi = new AuthApiService();
