import type { ReactNode } from 'react';
import { AccountLayoutContent } from '@/components/account/AccountLayoutContent';

/**
 * Layout pour l'espace client (protégé par authentification)
 */
export default function AccountLayout({ children }: { children: ReactNode }) {
    return <AccountLayoutContent>{children}</AccountLayoutContent>;
}
