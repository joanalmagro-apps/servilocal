import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { CreditCard, ArrowUpRight, ArrowDownRight, CheckCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getBookingsByProvider } from '@/services/api';
import type { Booking } from '@/types';

export default function ProviderPayments() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => { if (user) getBookingsByProvider(user.uid).then(setBookings); }, [user]);

    const totalEarnings = bookings.reduce((sum, b) => sum + b.totalAmount, 0);
    const deposits = bookings.reduce((sum, b) => sum + b.depositAmount, 0);

    return (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xl)' }}>{t('provider.payments')}</h1>

            <div className="grid-3" style={{ marginBottom: 'var(--space-xl)' }}>
                <div className="kpi-card">
                    <div className="kpi-value" style={{ color: 'var(--brand-success)' }}>{totalEarnings}€</div>
                    <div className="kpi-label">{t('provider.totalEarnings')}</div>
                </div>
                <div className="kpi-card">
                    <div className="kpi-value" style={{ color: 'var(--brand-warning)' }}>{deposits}€</div>
                    <div className="kpi-label">Depósitos cobrados</div>
                </div>
                <div className="kpi-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                        <CheckCircle size={18} style={{ color: 'var(--brand-success)' }} />
                        <span style={{ fontWeight: 600, color: 'var(--brand-success)' }}>{t('provider.stripeConnected')}</span>
                    </div>
                    <div className="kpi-label">Stripe Connect</div>
                </div>
            </div>

            <h2 style={{ fontSize: 'var(--font-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>Historial de transacciones</h2>
            <div className="table-container">
                <table>
                    <thead>
                        <tr><th>Fecha</th><th>Servicio</th><th>Cliente</th><th>Estado</th><th style={{ textAlign: 'right' }}>Importe</th></tr>
                    </thead>
                    <tbody>
                        {bookings.map(b => (
                            <tr key={b.id}>
                                <td style={{ fontSize: 'var(--font-sm)' }}>{b.date}</td>
                                <td style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{b.serviceName}</td>
                                <td style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{b.customerId ? 'Cliente registrado' : b.guestName}</td>
                                <td><span className={`badge badge-${b.status === 'confirmed' ? 'success' : b.status === 'completed' ? 'info' : 'warning'}`}>{t(`booking.status.${b.status}`)}</span></td>
                                <td style={{ textAlign: 'right', fontWeight: 700 }}>
                                    <span style={{ color: 'var(--brand-success)', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 4 }}>
                                        <ArrowUpRight size={14} /> {b.totalAmount}€
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
