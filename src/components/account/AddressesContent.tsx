'use client';

import { useState } from 'react';
import styles from './AddressesContent.module.css';

interface Address {
    id: string;
    type: 'billing' | 'shipping';
    isDefault: boolean;
    fullName: string;
    street: string;
    city: string;
    postalCode: string;
    country: string;
    phone: string;
}

const mockAddresses: Address[] = [
    {
        id: '1',
        type: 'billing',
        isDefault: true,
        fullName: 'Jean Dupont',
        street: '123 Rue de la Paix',
        city: 'Paris',
        postalCode: '75001',
        country: 'France',
        phone: '+33 6 12 34 56 78'
    },
    {
        id: '2',
        type: 'shipping',
        isDefault: false,
        fullName: 'Jean Dupont',
        street: '456 Avenue des Champs-Élysées',
        city: 'Paris',
        postalCode: '75008',
        country: 'France',
        phone: '+33 6 12 34 56 78'
    }
];

export function AddressesContent() {
    const [addresses] = useState<Address[]>(mockAddresses);
    const [isAddingNew, setIsAddingNew] = useState(false);

    return (
        <div className={styles.addressesContainer}>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.title}>Mes adresses</h1>
                    <p className={styles.subtitle}>Gérez vos adresses de livraison et de facturation</p>
                </div>
                <button
                    className={styles.addButton}
                    onClick={() => setIsAddingNew(true)}
                >
                    + Ajouter une adresse
                </button>
            </div>

            <div className={styles.addressesGrid}>
                {addresses.map((address) => (
                    <div key={address.id} className={styles.addressCard}>
                        {address.isDefault && (
                            <div className={styles.defaultBadge}>Par défaut</div>
                        )}

                        <div className={styles.addressType}>
                            <span className={styles.typeIcon}>
                                {address.type === 'billing' ? '💳' : '📦'}
                            </span>
                            <span className={styles.typeLabel}>
                                {address.type === 'billing' ? 'Facturation' : 'Livraison'}
                            </span>
                        </div>

                        <div className={styles.addressInfo}>
                            <div className={styles.addressName}>{address.fullName}</div>
                            <div className={styles.addressLine}>{address.street}</div>
                            <div className={styles.addressLine}>
                                {address.postalCode} {address.city}
                            </div>
                            <div className={styles.addressLine}>{address.country}</div>
                            <div className={styles.addressPhone}>{address.phone}</div>
                        </div>

                        <div className={styles.addressActions}>
                            <button className={styles.editButton}>
                                ✏️ Modifier
                            </button>
                            {!address.isDefault && (
                                <>
                                    <button className={styles.setDefaultButton}>
                                        Par défaut
                                    </button>
                                    <button className={styles.deleteButton}>
                                        🗑️ Supprimer
                                    </button>
                                </>
                            )}
                        </div>
                    </div>
                ))}

                {/* Add New Card */}
                <button
                    className={styles.addNewCard}
                    onClick={() => setIsAddingNew(true)}
                >
                    <div className={styles.addIcon}>+</div>
                    <div className={styles.addLabel}>Ajouter une nouvelle adresse</div>
                </button>
            </div>

            {isAddingNew && (
                <div className={styles.modal} onClick={() => setIsAddingNew(false)}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.modalHeader}>
                            <h2 className={styles.modalTitle}>Nouvelle adresse</h2>
                            <button
                                className={styles.closeButton}
                                onClick={() => setIsAddingNew(false)}
                            >
                                ✕
                            </button>
                        </div>

                        <form className={styles.addressForm}>
                            <div className={styles.formGroup}>
                                <label className={styles.label}>Type d'adresse</label>
                                <select className={styles.select}>
                                    <option value="shipping">Livraison</option>
                                    <option value="billing">Facturation</option>
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Nom complet *</label>
                                <input type="text" className={styles.input} placeholder="Jean Dupont" />
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Adresse *</label>
                                <input type="text" className={styles.input} placeholder="123 Rue de la Paix" />
                            </div>

                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Code postal *</label>
                                    <input type="text" className={styles.input} placeholder="75001" />
                                </div>
                                <div className={styles.formGroup}>
                                    <label className={styles.label}>Ville *</label>
                                    <input type="text" className={styles.input} placeholder="Paris" />
                                </div>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Pays *</label>
                                <select className={styles.select}>
                                    <option value="FR">France</option>
                                    <option value="BE">Belgique</option>
                                    <option value="CH">Suisse</option>
                                    <option value="LU">Luxembourg</option>
                                </select>
                            </div>

                            <div className={styles.formGroup}>
                                <label className={styles.label}>Téléphone *</label>
                                <input type="tel" className={styles.input} placeholder="+33 6 12 34 56 78" />
                            </div>

                            <div className={styles.checkboxGroup}>
                                <input type="checkbox" id="setDefault" className={styles.checkbox} />
                                <label htmlFor="setDefault" className={styles.checkboxLabel}>
                                    Définir comme adresse par défaut
                                </label>
                            </div>

                            <div className={styles.modalActions}>
                                <button
                                    type="button"
                                    className={styles.cancelButton}
                                    onClick={() => setIsAddingNew(false)}
                                >
                                    Annuler
                                </button>
                                <button type="submit" className={styles.saveButton}>
                                    Enregistrer
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
