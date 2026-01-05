import type { InputHTMLAttributes } from 'react';

import styles from './Radio.module.css';

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label: string;
}

export function Radio({ label, className = '', id, ...rest }: RadioProps) {
    const radioId = id || `radio-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={styles.wrapper}>
            <input
                type="radio"
                id={radioId}
                className={`${styles.radio} ${className}`}
                {...rest}
            />
            <span className={styles.indicator} />
            <label htmlFor={radioId} className={styles.label}>
                {label}
            </label>
        </div>
    );
}

interface RadioGroupProps {
    children: React.ReactNode;
    error?: string;
}

export function RadioGroup({ children, error }: RadioGroupProps) {
    return (
        <div className={styles.group}>
            {children}
            {error && <span className={styles.errorText}>{error}</span>}
        </div>
    );
}
