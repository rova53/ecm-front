import type { InputHTMLAttributes } from 'react';

import styles from './Checkbox.module.css';

interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label?: string;
    error?: string;
}

export function Checkbox({ label, error, className = '', id, ...rest }: CheckboxProps) {
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={styles.wrapper}>
            <div className={styles.checkboxWrapper}>
                <input
                    type="checkbox"
                    id={checkboxId}
                    className={`${styles.checkbox} ${className}`}
                    {...rest}
                />
                <span className={styles.checkmark}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="20 6 9 17 4 12" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </span>
                {label && (
                    <label htmlFor={checkboxId} className={styles.label}>
                        {label}
                    </label>
                )}
            </div>
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
}
