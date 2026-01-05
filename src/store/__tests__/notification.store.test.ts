import { renderHook, act } from '@testing-library/react';
import { useNotificationStore } from '../notification.store';

describe('NotificationStore', () => {
    beforeEach(() => {
        // Reset store before each test
        const { clearAll } = useNotificationStore.getState();
        clearAll();
        jest.clearAllMocks();
    });

    describe('addNotification', () => {
        it('should add a notification with auto-generated id', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    type: 'success',
                    message: 'Test notification',
                });
            });

            expect(result.current.notifications).toHaveLength(1);
            expect(result.current.notifications[0].type).toBe('success');
            expect(result.current.notifications[0].message).toBe('Test notification');
            expect(result.current.notifications[0].id).toBeDefined();
        });

        it('should add notification with custom id', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    id: 'custom-id',
                    type: 'info',
                    message: 'Custom ID notification',
                });
            });

            expect(result.current.notifications[0].id).toBe('custom-id');
        });

        it('should add notification with title and duration', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    type: 'warning',
                    title: 'Warning Title',
                    message: 'Warning message',
                    duration: 5000,
                });
            });

            const notification = result.current.notifications[0];
            expect(notification.title).toBe('Warning Title');
            expect(notification.duration).toBe(5000);
        });

        it('should add multiple notifications', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    type: 'success',
                    message: 'First',
                });
                result.current.addNotification({
                    type: 'error',
                    message: 'Second',
                });
                result.current.addNotification({
                    type: 'info',
                    message: 'Third',
                });
            });

            expect(result.current.notifications).toHaveLength(3);
        });

        it('should respect maxNotifications limit', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                // Add more than maxNotifications (default 5)
                for (let i = 0; i < 7; i++) {
                    result.current.addNotification({
                        type: 'info',
                        message: `Notification ${i}`,
                    });
                }
            });

            expect(result.current.notifications.length).toBeLessThanOrEqual(5);
        });
    });

    describe('removeNotification', () => {
        it('should remove notification by id', () => {
            const { result } = renderHook(() => useNotificationStore());

            let notificationId: string = '';

            act(() => {
                result.current.addNotification({
                    id: 'test-id',
                    type: 'success',
                    message: 'Test',
                });
                notificationId = 'test-id';
            });

            expect(result.current.notifications).toHaveLength(1);

            act(() => {
                result.current.removeNotification(notificationId);
            });

            expect(result.current.notifications).toHaveLength(0);
        });

        it('should not error when removing non-existent id', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.removeNotification('non-existent');
            });

            expect(result.current.notifications).toHaveLength(0);
        });
    });

    describe('clearAll', () => {
        it('should clear all notifications', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    type: 'success',
                    message: 'First',
                });
                result.current.addNotification({
                    type: 'error',
                    message: 'Second',
                });
                result.current.addNotification({
                    type: 'info',
                    message: 'Third',
                });
            });

            expect(result.current.notifications).toHaveLength(3);

            act(() => {
                result.current.clearAll();
            });

            expect(result.current.notifications).toHaveLength(0);
        });
    });

    describe('notification types', () => {
        it('should handle success notifications', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    type: 'success',
                    message: 'Success message',
                });
            });

            expect(result.current.notifications[0].type).toBe('success');
        });

        it('should handle error notifications', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    type: 'error',
                    message: 'Error message',
                });
            });

            expect(result.current.notifications[0].type).toBe('error');
        });

        it('should handle warning notifications', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    type: 'warning',
                    message: 'Warning message',
                });
            });

            expect(result.current.notifications[0].type).toBe('warning');
        });

        it('should handle info notifications', () => {
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    type: 'info',
                    message: 'Info message',
                });
            });

            expect(result.current.notifications[0].type).toBe('info');
        });
    });

    describe('notification actions', () => {
        it('should include action in notification', () => {
            const { result } = renderHook(() => useNotificationStore());
            const mockAction = jest.fn();

            act(() => {
                result.current.addNotification({
                    type: 'info',
                    message: 'Notification with action',
                    action: {
                        label: 'Undo',
                        onClick: mockAction,
                    },
                });
            });

            expect(result.current.notifications[0].action).toBeDefined();
            expect(result.current.notifications[0].action?.label).toBe('Undo');
        });
    });

    describe('auto-dismiss', () => {
        it('should auto-dismiss notification after duration', async () => {
            jest.useFakeTimers();
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    type: 'success',
                    message: 'Auto dismiss',
                    duration: 3000,
                });
            });

            expect(result.current.notifications).toHaveLength(1);

            act(() => {
                jest.advanceTimersByTime(3000);
            });

            expect(result.current.notifications).toHaveLength(0);

            jest.useRealTimers();
        });

        it('should not auto-dismiss if duration is 0', async () => {
            jest.useFakeTimers();
            const { result } = renderHook(() => useNotificationStore());

            act(() => {
                result.current.addNotification({
                    type: 'error',
                    message: 'Persistent',
                    duration: 0,
                });
            });

            expect(result.current.notifications).toHaveLength(1);

            act(() => {
                jest.advanceTimersByTime(10000);
            });

            expect(result.current.notifications).toHaveLength(1);

            jest.useRealTimers();
        });
    });

    describe('persistence', () => {
        it('should sync state across multiple hooks', () => {
            const { result: result1 } = renderHook(() => useNotificationStore());
            const { result: result2 } = renderHook(() => useNotificationStore());

            act(() => {
                result1.current.addNotification({
                    type: 'success',
                    message: 'Test',
                });
            });

            expect(result2.current.notifications).toHaveLength(1);
            expect(result2.current.notifications[0].message).toBe('Test');
        });

        it('should sync removal across instances', () => {
            const { result: result1 } = renderHook(() => useNotificationStore());
            const { result: result2 } = renderHook(() => useNotificationStore());

            let notificationId: string = '';

            act(() => {
                result1.current.addNotification({
                    id: 'sync-test',
                    type: 'info',
                    message: 'Sync test',
                });
                notificationId = 'sync-test';
            });

            expect(result2.current.notifications).toHaveLength(1);

            act(() => {
                result1.current.removeNotification(notificationId);
            });

            expect(result2.current.notifications).toHaveLength(0);
        });
    });
});
