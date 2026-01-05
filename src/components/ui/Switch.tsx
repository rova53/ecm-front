import type { InputHTMLAttributes } from 'react';

import styles from './Switch.module.css';

interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
    label?: string;
    switchSize?: 'sm' | 'md' | 'lg';
}

export function Switch({ label, switchSize = 'md', className = '', id, ...rest }: SwitchProps) {
    const switchId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={styles.wrapper}>
            <input
                type="checkbox"
                id={switchId}
                className={`${styles.switch} ${className}`}
                {...rest}
            />
            <label htmlFor={switchId} className={`${styles.slider} ${styles[switchSize]}`}>
                <span className={styles.thumb} />
            </label>
            {label && (
                <label htmlFor={switchId} className={styles.label}>
                    {label}
                </label>
            )}
        </div>
    );
}
