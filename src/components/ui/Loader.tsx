import styles from './Loader.module.css';

interface LoaderProps {
    size?: 'sm' | 'md' | 'lg';
    color?: string;
}

export function Loader({ size = 'md', color }: LoaderProps) {
    return (
        <div className={`${styles.loader} ${styles[size]}`} style={{ color }}>
            <svg viewBox="0 0 24 24" fill="none">
                <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeOpacity="0.25"
                />
                <path
                    d="M12 2a10 10 0 0 1 10 10"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                />
            </svg>
        </div>
    );
}
