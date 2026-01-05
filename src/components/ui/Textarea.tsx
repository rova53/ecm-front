import type { TextareaHTMLAttributes } from 'react';

import styles from './Textarea.module.css';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
    helperText?: string;
    fullWidth?: boolean;
    resize?: 'none' | 'vertical' | 'horizontal' | 'both';
}

export function Textarea({
    label,
    error,
    helperText,
    fullWidth = false,
    resize = 'vertical',
    className = '',
    id,
    ...rest
}: TextareaProps) {
    const textareaId = id || `textarea-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`${styles.wrapper} ${fullWidth ? styles.fullWidth : ''}`}>
            {label && (
                <label htmlFor={textareaId} className={styles.label}>
                    {label}
                    {rest.required && <span className={styles.required}>*</span>}
                </label>
            )}

            <textarea
                id={textareaId}
                className={`${styles.textarea} ${styles[resize]} ${error ? styles.error : ''
                    } ${className}`}
                {...rest}
            />

            {error && <span className={styles.errorText}>{error}</span>}
            {!error && helperText && <span className={styles.helperText}>{helperText}</span>}
        </div>
    );
}
