'use client';

import { useEffect, useState } from 'react';
import type { Notification } from '@/types/notification.types';

import styles from './Toast.module.css';

interface ToastProps {
    notification: Notification;
    onDismiss: (id: string) => void;
}

export function Toast({ notification, onDismiss }: ToastProps) {
    const [isExiting, setIsExiting] = useState(false);

    const handleDismiss = () => {
        setIsExiting(true);
        setTimeout(() => {
            onDismiss(notification.id);
        }, 300); // Durée de l'animation de sortie
    };

    useEffect(() => {
        // Animation d'entrée
        const timer = setTimeout(() => {
            setIsExiting(false);
        }, 50);

        return () => clearTimeout(timer);
    }, []);

    const getIcon = () => {
        switch (notification.type) {
            case 'success':
                return (
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                        <polyline points="22 4 12 14.01 9 11.01" />
                    </svg>
                );
            case 'error':
                return (
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="15" y1="9" x2="9" y2="15" />
                        <line x1="9" y1="9" x2="15" y2="15" />
                    </svg>
                );
            case 'warning':
                return (
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                        <line x1="12" y1="9" x2="12" y2="13" />
                        <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                );
            case 'info':
                return (
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="16" x2="12" y2="12" />
                        <line x1="12" y1="8" x2="12.01" y2="8" />
                    </svg>
                );
        }
    };

    return (
        <div
            className={`${styles.toast} ${styles[notification.type]} ${isExiting ? styles.exiting : styles.entering
                }`}
            role="alert"
            aria-live={notification.type === 'error' ? 'assertive' : 'polite'}
            aria-atomic="true"
        >
            <div className={styles.icon}>{getIcon()}</div>

            <div className={styles.content}>
                <div className={styles.message}>{notification.message}</div>
                {notification.description && (
                    <div className={styles.description}>{notification.description}</div>
                )}

                {notification.action && (
                    <button
                        className={styles.actionButton}
                        onClick={() => {
                            notification.action?.onClick();
                            handleDismiss();
                        }}
                    >
                        {notification.action.label}
                    </button>
                )}
            </div>

            {notification.dismissible && (
                <button
                    className={styles.dismissButton}
                    onClick={handleDismiss}
                    aria-label="Fermer la notification"
                >
                    <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                </button>
            )}
        </div>
    );
}
