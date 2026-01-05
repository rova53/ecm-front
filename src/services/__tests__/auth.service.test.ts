import { authApi } from '../auth.service';
import { apiClient } from '@/lib/api-client';

jest.mock('@/lib/api-client');

describe('AuthApiService', () => {
    const mockApiClient = apiClient as jest.Mocked<typeof apiClient>;

    beforeEach(() => {
        jest.clearAllMocks();
    });

    describe('login', () => {
        it('should login successfully', async () => {
            const mockResponse = {
                success: true,
                data: {
                    user: {
                        id: '1',
                        email: 'test@example.com',
                        name: 'Test User',
                    },
                    tokens: {
                        accessToken: 'access-token',
                        refreshToken: 'refresh-token',
                        expiresIn: 3600,
                    },
                },
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            const result = await authApi.login({
                email: 'test@example.com',
                password: 'password123',
            });

            expect(mockApiClient.post).toHaveBeenCalledWith(
                '/auth/login',
                expect.objectContaining({
                    email: 'test@example.com',
                    password: 'password123',
                })
            );
            expect(result.user.email).toBe('test@example.com');
            expect(result.tokens.accessToken).toBe('access-token');
        });

        it('should handle login errors', async () => {
            mockApiClient.post.mockRejectedValue(new Error('Invalid credentials'));

            await expect(
                authApi.login({ email: 'test@example.com', password: 'wrong' })
            ).rejects.toThrow('Invalid credentials');
        });
    });

    describe('register', () => {
        it('should register a new user', async () => {
            const mockResponse = {
                success: true,
                data: {
                    user: {
                        id: '2',
                        email: 'newuser@example.com',
                        name: 'New User',
                    },
                    tokens: {
                        accessToken: 'access-token',
                        refreshToken: 'refresh-token',
                        expiresIn: 3600,
                    },
                },
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            const result = await authApi.register({
                email: 'newuser@example.com',
                password: 'Password123!',
                passwordConfirm: 'Password123!',
                name: 'New User',
                acceptTerms: true,
            });

            expect(mockApiClient.post).toHaveBeenCalledWith('/auth/register', expect.any(Object));
            expect(result.user.email).toBe('newuser@example.com');
        });
    });

    describe('logout', () => {
        it('should logout successfully', async () => {
            mockApiClient.post.mockResolvedValue(undefined);

            await authApi.logout();

            expect(mockApiClient.post).toHaveBeenCalledWith('/auth/logout');
        });
    });

    describe('refreshToken', () => {
        it('should refresh tokens', async () => {
            const mockResponse = {
                success: true,
                data: {
                    accessToken: 'new-access-token',
                    refreshToken: 'new-refresh-token',
                    expiresIn: 3600,
                },
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            const result = await authApi.refreshToken('old-refresh-token');

            expect(mockApiClient.post).toHaveBeenCalledWith('/auth/refresh', {
                refreshToken: 'old-refresh-token',
            });
            expect(result.accessToken).toBe('new-access-token');
        });
    });

    describe('getProfile', () => {
        it('should fetch user profile', async () => {
            const mockResponse = {
                success: true,
                data: {
                    id: '1',
                    email: 'test@example.com',
                    name: 'Test User',
                    avatar: 'https://example.com/avatar.jpg',
                },
            };
            mockApiClient.get.mockResolvedValue(mockResponse);

            const result = await authApi.getProfile();

            expect(mockApiClient.get).toHaveBeenCalledWith('/auth/profile');
            expect(result.email).toBe('test@example.com');
        });
    });

    describe('updateProfile', () => {
        it('should update user profile', async () => {
            const mockResponse = {
                success: true,
                data: {
                    id: '1',
                    email: 'test@example.com',
                    name: 'Updated Name',
                    phone: '+33123456789',
                },
            };
            mockApiClient.put.mockResolvedValue(mockResponse);

            const result = await authApi.updateProfile({
                name: 'Updated Name',
                phone: '+33123456789',
            });

            expect(mockApiClient.put).toHaveBeenCalledWith('/auth/profile', expect.any(Object));
            expect(result.name).toBe('Updated Name');
        });
    });

    describe('forgotPassword', () => {
        it('should send forgot password email', async () => {
            const mockResponse = {
                success: true,
                data: { message: 'Email sent' },
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            const result = await authApi.forgotPassword({ email: 'test@example.com' });

            expect(mockApiClient.post).toHaveBeenCalledWith('/auth/forgot-password', {
                email: 'test@example.com',
            });
            expect(result.message).toBe('Email sent');
        });
    });

    describe('resetPassword', () => {
        it('should reset password with token', async () => {
            const mockResponse = {
                success: true,
                data: { message: 'Password reset successful' },
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            const result = await authApi.resetPassword({
                token: 'reset-token',
                password: 'NewPassword123!',
                passwordConfirm: 'NewPassword123!',
            });

            expect(mockApiClient.post).toHaveBeenCalledWith(
                '/auth/reset-password',
                expect.any(Object)
            );
            expect(result.message).toContain('successful');
        });
    });

    describe('checkEmailExists', () => {
        it('should return true if email exists', async () => {
            const mockResponse = {
                success: true,
                data: { exists: true },
            };
            mockApiClient.get.mockResolvedValue(mockResponse);

            const result = await authApi.checkEmailExists('existing@example.com');

            expect(result).toBe(true);
        });

        it('should return false if email does not exist', async () => {
            const mockResponse = {
                success: true,
                data: { exists: false },
            };
            mockApiClient.get.mockResolvedValue(mockResponse);

            const result = await authApi.checkEmailExists('new@example.com');

            expect(result).toBe(false);
        });

        it('should return false on error', async () => {
            mockApiClient.get.mockRejectedValue(new Error('Network error'));

            const result = await authApi.checkEmailExists('test@example.com');

            expect(result).toBe(false);
        });
    });

    describe('socialLogin', () => {
        it('should login with Google', async () => {
            const mockResponse = {
                success: true,
                data: {
                    user: { id: '1', email: 'test@gmail.com', name: 'Test User' },
                    tokens: { accessToken: 'token', refreshToken: 'refresh', expiresIn: 3600 },
                },
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            const result = await authApi.socialLogin('google', 'google-token');

            expect(mockApiClient.post).toHaveBeenCalledWith('/auth/social/google', {
                token: 'google-token',
            });
            expect(result.user.email).toContain('gmail.com');
        });
    });

    describe('2FA', () => {
        it('should enable 2FA', async () => {
            const mockResponse = {
                success: true,
                data: {
                    secret: 'secret-key',
                    qrCode: 'data:image/png;base64,...',
                },
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            const result = await authApi.enable2FA();

            expect(mockApiClient.post).toHaveBeenCalledWith('/auth/2fa/enable');
            expect(result.secret).toBeDefined();
            expect(result.qrCode).toBeDefined();
        });

        it('should verify 2FA code', async () => {
            const mockResponse = {
                success: true,
                data: { message: '2FA enabled successfully' },
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            const result = await authApi.verify2FA('123456');

            expect(mockApiClient.post).toHaveBeenCalledWith('/auth/2fa/verify', { code: '123456' });
            expect(result.message).toContain('successful');
        });

        it('should disable 2FA', async () => {
            const mockResponse = {
                success: true,
                data: { message: '2FA disabled' },
            };
            mockApiClient.post.mockResolvedValue(mockResponse);

            const result = await authApi.disable2FA('123456');

            expect(mockApiClient.post).toHaveBeenCalledWith('/auth/2fa/disable', {
                code: '123456',
            });
            expect(result.message).toContain('disabled');
        });
    });
});
