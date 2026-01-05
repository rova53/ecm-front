'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';
import { useAuthStore } from '@/store/auth.store';
import { Button } from '@/components/ui';
import styles from './ProfileContent.module.css';

export function ProfileContent() {
    const { user, updateUser } = useAuthStore();
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        phone: '',
        birthdate: '',
    });

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setSuccessMessage('');

        try {
            // Simulation d'une requête API
            await new Promise((resolve) => setTimeout(resolve, 1000));

            updateUser({
                name: formData.name,
                email: formData.email,
            });

            setSuccessMessage('Profil mis à jour avec succès !');
            setIsEditing(false);

            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (error) {
            console.error('Error updating profile:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCancel = () => {
        setFormData({
            name: user?.name || '',
            email: user?.email || '',
            phone: '',
            birthdate: '',
        });
        setIsEditing(false);
    };

    const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [field]: e.target.value });
    };

    return (
        <div className={styles.profileContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>Mon profil</h1>
                <p className={styles.subtitle}>Gérez vos informations personnelles et vos préférences</p>
            </div>

            {successMessage && (
                <div className={styles.successAlert}>
                    <span className={styles.successIcon}>✓</span>
                    {successMessage}
                </div>
            )}

            {/* Avatar Section */}
            <div className={styles.avatarSection}>
                <div className={styles.avatarWrapper}>
                    {user?.avatar ? (
                        <Image
                            src={user.avatar}
                            alt={user.name}
                            width={120}
                            height={120}
                            className={styles.avatar}
                        />
                    ) : (
                        <div className={styles.avatarPlaceholder}>
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                    )}
                </div>
                <div className={styles.avatarActions}>
                    <h2 className={styles.userName}>{user?.name}</h2>
                    <p className={styles.userEmail}>{user?.email}</p>
                    <button className={styles.changeAvatarButton}>
                        📷 Changer la photo
                    </button>
                </div>
            </div>

            {/* Profile Form */}
            <div className={styles.formSection}>
                <div className={styles.formHeader}>
                    <h3 className={styles.formTitle}>Informations personnelles</h3>
                    {!isEditing && (
                        <button
                            onClick={() => setIsEditing(true)}
                            className={styles.editButton}
                        >
                            ✏️ Modifier
                        </button>
                    )}
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name" className={styles.label}>
                                Nom complet *
                            </label>
                            <input
                                id="name"
                                type="text"
                                value={formData.name}
                                onChange={handleChange('name')}
                                className={styles.input}
                                disabled={!isEditing || isLoading}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="email" className={styles.label}>
                                Email *
                            </label>
                            <input
                                id="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange('email')}
                                className={styles.input}
                                disabled={!isEditing || isLoading}
                                required
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="phone" className={styles.label}>
                                Téléphone
                            </label>
                            <input
                                id="phone"
                                type="tel"
                                value={formData.phone}
                                onChange={handleChange('phone')}
                                className={styles.input}
                                placeholder="+33 6 12 34 56 78"
                                disabled={!isEditing || isLoading}
                            />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="birthdate" className={styles.label}>
                                Date de naissance
                            </label>
                            <input
                                id="birthdate"
                                type="date"
                                value={formData.birthdate}
                                onChange={handleChange('birthdate')}
                                className={styles.input}
                                disabled={!isEditing || isLoading}
                            />
                        </div>
                    </div>

                    {isEditing && (
                        <div className={styles.formActions}>
                            <Button
                                type="button"
                                variant="secondary"
                                onClick={handleCancel}
                                disabled={isLoading}
                            >
                                Annuler
                            </Button>
                            <Button type="submit" disabled={isLoading}>
                                {isLoading ? 'Enregistrement...' : 'Enregistrer les modifications'}
                            </Button>
                        </div>
                    )}
                </form>
            </div>

            {/* Additional Info */}
            <div className={styles.infoGrid}>
                <div className={styles.infoCard}>
                    <div className={styles.infoIcon}>🔐</div>
                    <div className={styles.infoContent}>
                        <h4 className={styles.infoTitle}>Mot de passe</h4>
                        <p className={styles.infoText}>Dernière modification il y a 3 mois</p>
                        <button className={styles.infoButton}>Changer le mot de passe</button>
                    </div>
                </div>

                <div className={styles.infoCard}>
                    <div className={styles.infoIcon}>📧</div>
                    <div className={styles.infoContent}>
                        <h4 className={styles.infoTitle}>Notifications</h4>
                        <p className={styles.infoText}>Gérez vos préférences de communication</p>
                        <button className={styles.infoButton}>Configurer</button>
                    </div>
                </div>

                <div className={styles.infoCard}>
                    <div className={styles.infoIcon}>🗑️</div>
                    <div className={styles.infoContent}>
                        <h4 className={styles.infoTitle}>Supprimer le compte</h4>
                        <p className={styles.infoText}>Cette action est irréversible</p>
                        <button className={`${styles.infoButton} ${styles.dangerButton}`}>
                            Supprimer mon compte
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
