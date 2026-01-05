import type { InputHTMLAttributes, ReactNode } from 'react';

import styles from './Input.module.css';

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    label?: string;
    error?: string;
    helperText?: string;
    leftIcon?: ReactNode;
    rightIcon?: ReactNode;
    fullWidth?: boolean;
    inputSize?: 'sm' | 'md' | 'lg';
}

export function Input({
    label,
    error,
    helperText,
    leftIcon,
    rightIcon,
    fullWidth = false,
    inputSize = 'md',
    className = '',
    id,
    ...rest
}: InputProps) {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`${styles.wrapper} ${fullWidth ? styles.fullWidth : ''}`}>
            {label && (
                <label htmlFor={inputId} className={styles.label}>
                    {label}
                    {rest.required && <span className={styles.required}>*</span>}
                </label>
            )}

            <div
                className={`${styles.inputWrapper} ${styles[inputSize]} ${error ? styles.error : ''
                    } ${rest.disabled ? styles.disabled : ''}`}
            >
                {leftIcon && <span className={styles.leftIcon}>{leftIcon}</span>}
                <input id={inputId} className={`${styles.input} ${className}`} {...rest} />
                {rightIcon && <span className={styles.rightIcon}>{rightIcon}</span>}
            </div>

            {error && <span className={styles.errorText}>{error}</span>}
            {!error && helperText && <span className={styles.helperText}>{helperText}</span>}
        </div>
    );
}
