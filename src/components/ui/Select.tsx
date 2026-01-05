import type { SelectHTMLAttributes } from 'react';

import styles from './Select.module.css';

interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    helperText?: string;
    options: SelectOption[];
    placeholder?: string;
    fullWidth?: boolean;
}

export function Select({
    label,
    error,
    helperText,
    options,
    placeholder,
    fullWidth = false,
    className = '',
    id,
    ...rest
}: SelectProps) {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;

    return (
        <div className={`${styles.wrapper} ${fullWidth ? styles.fullWidth : ''}`}>
            {label && (
                <label htmlFor={selectId} className={styles.label}>
                    {label}
                    {rest.required && <span className={styles.required}>*</span>}
                </label>
            )}

            <div className={`${styles.selectWrapper} ${error ? styles.error : ''}`}>
                <select
                    id={selectId}
                    className={`${styles.select} ${className}`}
                    {...rest}
                >
                    {placeholder && (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    )}
                    {options.map((option) => (
                        <option
                            key={option.value}
                            value={option.value}
                            disabled={option.disabled}
                        >
                            {option.label}
                        </option>
                    ))}
                </select>
                <span className={styles.icon}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </span>
            </div>

            {error && <span className={styles.errorText}>{error}</span>}
            {!error && helperText && <span className={styles.helperText}>{helperText}</span>}
        </div>
    );
}
