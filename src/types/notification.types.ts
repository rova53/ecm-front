export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
    id: string;
    type: NotificationType;
    message: string;
    description?: string;
    duration?: number; // en millisecondes, 0 = pas d'auto-dismiss
    dismissible?: boolean;
    action?: {
        label: string;
        onClick: () => void;
    };
}

export interface NotificationOptions {
    type?: NotificationType;
    description?: string;
    duration?: number;
    dismissible?: boolean;
    action?: {
        label: string;
        onClick: () => void;
    };
}
