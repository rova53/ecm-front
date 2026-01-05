'use client';

import { useNotificationStore } from '@/store/notification.store';

/**
 * Exemple de page de démonstration du système de notifications
 * 
 * Cette page peut être créée dans src/app/demo/notifications/page.tsx
 * pour tester et démontrer le système de notifications
 */
export default function NotificationDemo() {
    const { success, error, warning, info, addNotification } = useNotificationStore();

    return (
        <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '2rem' }}>Système de Notifications - Démo</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Notifications simples */}
                <section>
                    <h2>Notifications simples</h2>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <button onClick={() => success('Opération réussie !')}>
                            Success
                        </button>
                        <button onClick={() => error('Une erreur est survenue')}>
                            Error
                        </button>
                        <button onClick={() => warning('Attention à cette action')}>
                            Warning
                        </button>
                        <button onClick={() => info('Information importante')}>
                            Info
                        </button>
                    </div>
                </section>

                {/* Avec description */}
                <section>
                    <h2>Avec description</h2>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <button
                            onClick={() =>
                                success(
                                    'Produit ajouté',
                                    'Le produit a été ajouté à votre panier avec succès'
                                )
                            }
                        >
                            Success avec description
                        </button>
                        <button
                            onClick={() =>
                                error(
                                    'Erreur de connexion',
                                    'Impossible de se connecter au serveur. Veuillez réessayer.'
                                )
                            }
                        >
                            Error avec description
                        </button>
                    </div>
                </section>

                {/* Durées personnalisées */}
                <section>
                    <h2>Durées personnalisées</h2>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <button onClick={() => success('Message rapide', undefined, 2000)}>
                            2 secondes
                        </button>
                        <button onClick={() => info('Message long', undefined, 10000)}>
                            10 secondes
                        </button>
                        <button onClick={() => warning('Message persistant', 'Ne se ferme pas automatiquement', 0)}>
                            Persistant (0)
                        </button>
                    </div>
                </section>

                {/* Avec action */}
                <section>
                    <h2>Avec bouton d&apos;action</h2>
                    <button
                        onClick={() =>
                            addNotification('Nouvelle commande reçue', {
                                type: 'info',
                                description: 'Commande #12345',
                                action: {
                                    label: 'Voir',
                                    onClick: () => alert('Action clicked!'),
                                },
                            })
                        }
                    >
                        Notification avec action
                    </button>
                </section>

                {/* Non dismissible */}
                <section>
                    <h2>Non dismissible</h2>
                    <button
                        onClick={() =>
                            addNotification('Message important', {
                                type: 'warning',
                                description: 'Cette notification ne peut pas être fermée manuellement',
                                dismissible: false,
                                duration: 5000,
                            })
                        }
                    >
                        Non dismissible
                    </button>
                </section>

                {/* Multiples */}
                <section>
                    <h2>Notifications multiples</h2>
                    <button
                        onClick={() => {
                            success('Première notification');
                            setTimeout(() => error('Deuxième notification'), 300);
                            setTimeout(() => warning('Troisième notification'), 600);
                            setTimeout(() => info('Quatrième notification'), 900);
                        }}
                    >
                        Afficher 4 notifications
                    </button>
                </section>
            </div>
        </div>
    );
}
