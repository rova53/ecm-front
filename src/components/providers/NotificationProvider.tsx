'use client';

import { useNotificationStore } from '@/store/notification.store';
import { Toast } from '@/components/ui/Toast';

import styles from './NotificationProvider.module.css';

export function NotificationProvider() {
    const { notifications, removeNotification } = useNotificationStore();

    if (notifications.length === 0) {
        return null;
    }

    return (
        <div className={styles.container} aria-label="Notifications">
            {notifications.map((notification) => (
                <Toast
                    key={notification.id}
                    notification={notification}
                    onDismiss={removeNotification}
                />
            ))}
        </div>
    );
}
