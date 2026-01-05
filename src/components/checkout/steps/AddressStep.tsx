'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import styles from './Steps.module.css';

interface AddressStepProps {
    data: any;
    onUpdate: (data: any) => void;
    onNext: () => void;
}

export function AddressStep({ data, onUpdate, onNext }: AddressStepProps) {
    const [errors, setErrors] = useState<Record<string, string>>({});

    const validateForm = () => {
        const newErrors: Record<string, string> = {};

        if (!data.firstName.trim()) newErrors.firstName = 'Le prénom est requis';
        if (!data.lastName.trim()) newErrors.lastName = 'Le nom est requis';
        if (!data.email.trim()) newErrors.email = 'L\'email est requis';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            newErrors.email = 'Email invalide';
        }
        if (!data.phone.trim()) newErrors.phone = 'Le téléphone est requis';
        if (!data.address.trim()) newErrors.address = 'L\'adresse est requise';
        if (!data.city.trim()) newErrors.city = 'La ville est requise';
        if (!data.postalCode.trim()) newErrors.postalCode = 'Le code postal est requis';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            onNext();
        }
    };

    return (
        <form onSubmit={handleSubmit} className={styles.stepForm}>
            <h2 className={styles.stepTitle}>Adresse de livraison</h2>
            <p className={styles.stepDescription}>
                Renseignez votre adresse de livraison pour recevoir votre commande
            </p>

            <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>
                        Prénom <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="text"
                        className={`${styles.input} ${errors.firstName ? styles.error : ''}`}
                        value={data.firstName}
                        onChange={(e) => onUpdate({ firstName: e.target.value })}
                        placeholder="Jean"
                    />
                    {errors.firstName && <span className={styles.errorText}>{errors.firstName}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>
                        Nom <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="text"
                        className={`${styles.input} ${errors.lastName ? styles.error : ''}`}
                        value={data.lastName}
                        onChange={(e) => onUpdate({ lastName: e.target.value })}
                        placeholder="Dupont"
                    />
                    {errors.lastName && <span className={styles.errorText}>{errors.lastName}</span>}
                </div>
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>
                    Email <span className={styles.required}>*</span>
                </label>
                <input
                    type="email"
                    className={`${styles.input} ${errors.email ? styles.error : ''}`}
                    value={data.email}
                    onChange={(e) => onUpdate({ email: e.target.value })}
                    placeholder="jean.dupont@example.com"
                />
                {errors.email && <span className={styles.errorText}>{errors.email}</span>}
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>
                    Téléphone <span className={styles.required}>*</span>
                </label>
                <input
                    type="tel"
                    className={`${styles.input} ${errors.phone ? styles.error : ''}`}
                    value={data.phone}
                    onChange={(e) => onUpdate({ phone: e.target.value })}
                    placeholder="06 12 34 56 78"
                />
                {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>
                    Adresse <span className={styles.required}>*</span>
                </label>
                <input
                    type="text"
                    className={`${styles.input} ${errors.address ? styles.error : ''}`}
                    value={data.address}
                    onChange={(e) => onUpdate({ address: e.target.value })}
                    placeholder="123 rue de la Paix"
                />
                {errors.address && <span className={styles.errorText}>{errors.address}</span>}
            </div>

            <div className={styles.formGrid}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>
                        Code postal <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="text"
                        className={`${styles.input} ${errors.postalCode ? styles.error : ''}`}
                        value={data.postalCode}
                        onChange={(e) => onUpdate({ postalCode: e.target.value })}
                        placeholder="75001"
                    />
                    {errors.postalCode && <span className={styles.errorText}>{errors.postalCode}</span>}
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>
                        Ville <span className={styles.required}>*</span>
                    </label>
                    <input
                        type="text"
                        className={`${styles.input} ${errors.city ? styles.error : ''}`}
                        value={data.city}
                        onChange={(e) => onUpdate({ city: e.target.value })}
                        placeholder="Paris"
                    />
                    {errors.city && <span className={styles.errorText}>{errors.city}</span>}
                </div>
            </div>

            <div className={styles.formGroup}>
                <label className={styles.label}>
                    Pays <span className={styles.required}>*</span>
                </label>
                <select
                    className={styles.select}
                    value={data.country}
                    onChange={(e) => onUpdate({ country: e.target.value })}
                >
                    <option value="France">France</option>
                    <option value="Belgique">Belgique</option>
                    <option value="Suisse">Suisse</option>
                    <option value="Luxembourg">Luxembourg</option>
                </select>
            </div>

            <div className={styles.formActions}>
                <Button type="submit" size="lg">
                    Continuer vers la livraison →
                </Button>
            </div>
        </form>
    );
}
