import { create } from 'zustand';
import type { Notification, NotificationOptions } from '@/types/notification.types';

interface NotificationStore {
    notifications: Notification[];
    addNotification: (message: string, options?: NotificationOptions) => string;
    removeNotification: (id: string) => void;
    clearAll: () => void;
    success: (message: string, description?: string, duration?: number) => string;
    error: (message: string, description?: string, duration?: number) => string;
    warning: (message: string, description?: string, duration?: number) => string;
    info: (message: string, description?: string, duration?: number) => string;
}

const generateId = () => `notification-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;

export const useNotificationStore = create<NotificationStore>((set, get) => ({
    notifications: [],

    addNotification: (message, options = {}) => {
        const id = generateId();
        const notification: Notification = {
            id,
            message,
            type: options.type || 'info',
            description: options.description,
            duration: options.duration !== undefined ? options.duration : 5000,
            dismissible: options.dismissible !== undefined ? options.dismissible : true,
            action: options.action,
        };

        set((state) => ({
            notifications: [...state.notifications, notification],
        }));

        // Auto-dismiss si duration > 0
        if (notification.duration && notification.duration > 0) {
            setTimeout(() => {
                get().removeNotification(id);
            }, notification.duration);
        }

        return id;
    },

    removeNotification: (id) => {
        set((state) => ({
            notifications: state.notifications.filter((n) => n.id !== id),
        }));
    },

    clearAll: () => {
        set({ notifications: [] });
    },

    // Méthodes de raccourci
    success: (message, description, duration) => {
        return get().addNotification(message, {
            type: 'success',
            description,
            duration,
        });
    },

    error: (message, description, duration) => {
        return get().addNotification(message, {
            type: 'error',
            description,
            duration: duration !== undefined ? duration : 7000, // Les erreurs restent plus longtemps
        });
    },

    warning: (message, description, duration) => {
        return get().addNotification(message, {
            type: 'warning',
            description,
            duration,
        });
    },

    info: (message, description, duration) => {
        return get().addNotification(message, {
            type: 'info',
            description,
            duration,
        });
    },
}));
