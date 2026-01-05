import { renderHook, act, waitFor } from '@testing-library/react';
import { useAuthStore } from '../auth.store';

// Mock api-client
jest.mock('@/lib/api-client', () => ({
    apiClient: {
        get: jest.fn(),
        post: jest.fn(),
    },
}));

describe('AuthStore', () => {
    beforeEach(() => {
        // Reset store before each test
        const { logout } = useAuthStore.getState();
        logout();
        jest.clearAllMocks();
        // Clear localStorage
        localStorage.clear();
    });

    describe('login', () => {
        it('should set user and token on successful login', async () => {
            const mockUser = {
                id: '1',
                email: 'test@example.com',
                name: 'Test User',
            };
            const mockToken = 'mock-token-123';

            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.login(mockUser, mockToken);
            });

            expect(result.current.user).toEqual(mockUser);
            expect(result.current.token).toBe(mockToken);
            expect(result.current.isAuthenticated).toBe(true);
        });

        it('should save token to localStorage', () => {
            const mockUser = {
                id: '1',
                email: 'test@example.com',
                name: 'Test User',
            };
            const mockToken = 'mock-token-123';

            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.login(mockUser, mockToken);
            });

            expect(localStorage.getItem('auth-token')).toBe(mockToken);
        });
    });

    describe('logout', () => {
        it('should clear user and token', () => {
            const { result } = renderHook(() => useAuthStore());

            // First login
            act(() => {
                result.current.login(
                    { id: '1', email: 'test@example.com', name: 'Test' },
                    'token'
                );
            });

            expect(result.current.isAuthenticated).toBe(true);

            // Then logout
            act(() => {
                result.current.logout();
            });

            expect(result.current.user).toBeNull();
            expect(result.current.token).toBeNull();
            expect(result.current.isAuthenticated).toBe(false);
        });

        it('should remove token from localStorage', () => {
            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.login(
                    { id: '1', email: 'test@example.com', name: 'Test' },
                    'token'
                );
                result.current.logout();
            });

            expect(localStorage.getItem('auth-token')).toBeNull();
        });
    });

    describe('updateUser', () => {
        it('should update user information', () => {
            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.login(
                    { id: '1', email: 'test@example.com', name: 'Test' },
                    'token'
                );
            });

            const updatedData = {
                name: 'Updated Name',
                phone: '+1234567890',
            };

            act(() => {
                result.current.updateUser(updatedData);
            });

            expect(result.current.user?.name).toBe('Updated Name');
            expect(result.current.user?.phone).toBe('+1234567890');
            expect(result.current.user?.email).toBe('test@example.com'); // unchanged
        });

        it('should not update if user is null', () => {
            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.updateUser({ name: 'New Name' });
            });

            expect(result.current.user).toBeNull();
        });
    });

    describe('setToken', () => {
        it('should update token', () => {
            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.setToken('new-token');
            });

            expect(result.current.token).toBe('new-token');
        });

        it('should update localStorage', () => {
            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.setToken('new-token');
            });

            expect(localStorage.getItem('auth-token')).toBe('new-token');
        });

        it('should remove from localStorage if token is null', () => {
            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.setToken('token');
                result.current.setToken(null);
            });

            expect(localStorage.getItem('auth-token')).toBeNull();
        });
    });

    describe('initializeAuth', () => {
        it('should restore token from localStorage', () => {
            localStorage.setItem('auth-token', 'stored-token');

            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.initializeAuth();
            });

            expect(result.current.token).toBe('stored-token');
        });

        it('should handle missing token in localStorage', () => {
            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.initializeAuth();
            });

            expect(result.current.token).toBeNull();
        });
    });

    describe('isAuthenticated', () => {
        it('should return false when no user', () => {
            const { result } = renderHook(() => useAuthStore());
            expect(result.current.isAuthenticated).toBe(false);
        });

        it('should return true when user exists', () => {
            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.login(
                    { id: '1', email: 'test@example.com', name: 'Test' },
                    'token'
                );
            });

            expect(result.current.isAuthenticated).toBe(true);
        });
    });

    describe('hasRole', () => {
        it('should return true if user has the role', () => {
            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.login(
                    {
                        id: '1',
                        email: 'admin@example.com',
                        name: 'Admin',
                        role: 'admin',
                    },
                    'token'
                );
            });

            expect(result.current.hasRole('admin')).toBe(true);
            expect(result.current.hasRole('user')).toBe(false);
        });

        it('should return false if no user', () => {
            const { result } = renderHook(() => useAuthStore());
            expect(result.current.hasRole('admin')).toBe(false);
        });

        it('should return false if user has no role', () => {
            const { result } = renderHook(() => useAuthStore());

            act(() => {
                result.current.login(
                    { id: '1', email: 'test@example.com', name: 'Test' },
                    'token'
                );
            });

            expect(result.current.hasRole('admin')).toBe(false);
        });
    });

    describe('persistence', () => {
        it('should persist state across store instances', () => {
            const { result: result1 } = renderHook(() => useAuthStore());

            act(() => {
                result1.current.login(
                    { id: '1', email: 'test@example.com', name: 'Test' },
                    'token-123'
                );
            });

            // Create new instance
            const { result: result2 } = renderHook(() => useAuthStore());

            expect(result2.current.user?.email).toBe('test@example.com');
            expect(result2.current.token).toBe('token-123');
            expect(result2.current.isAuthenticated).toBe(true);
        });

        it('should sync logout across instances', () => {
            const { result: result1 } = renderHook(() => useAuthStore());
            const { result: result2 } = renderHook(() => useAuthStore());

            act(() => {
                result1.current.login(
                    { id: '1', email: 'test@example.com', name: 'Test' },
                    'token'
                );
            });

            expect(result2.current.isAuthenticated).toBe(true);

            act(() => {
                result1.current.logout();
            });

            expect(result2.current.isAuthenticated).toBe(false);
        });
    });
});
