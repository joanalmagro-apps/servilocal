import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar, Clock, MapPin, XCircle, RefreshCw } from 'lucide-react';
import { getBookingsByCustomer, cancelBooking, requestRefund } from '@/services/api';
import type { Booking } from '@/types';

const statusColors: Record<string, string> = {
    pending: 'warning',
    confirmed: 'success',
    completed: 'info',
    cancelled: 'error',
    no_show: 'error',
    refund_requested: 'warning'
};

export default function MyBookings() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);

    useEffect(() => {
        if (user) getBookingsByCustomer(user.uid).then(setBookings);
    }, [user]);

    const handleCancel = async (id: string) => {
        const reason = window.prompt(t('booking.cancelReasonPrompt') || 'Motivo de la cancelación:');
        if (reason !== null) {
            try {
                await cancelBooking(id, reason);
                if (user) getBookingsByCustomer(user.uid).then(setBookings);
            } catch (error) {
                alert(t('common.error'));
            }
        }
    };

    const handleRefundRequest = async (id: string) => {
        const reason = window.prompt(t('booking.refundReasonPrompt') || 'Motivo de la solicitud de reembolso:');
        if (reason !== null) {
            try {
                await requestRefund(id, reason);
                if (user) getBookingsByCustomer(user.uid).then(setBookings);
            } catch (error) {
                alert(t('common.error'));
            }
        }
    };

    if (!user) return <div className="page-content container" style={{ textAlign: 'center', padding: '80px 0' }}><p>Inicia sesión para ver tus reservas</p></div>;

    return (
        <div className="page-content">
            <div className="container" style={{ maxWidth: 800, paddingTop: 'var(--space-xl)' }}>
                <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xl)' }}>{t('nav.myBookings')}</h1>
                {bookings.length === 0 ? (
                    <div className="empty-state"><Calendar size={64} /><h3>{t('provider.noBookings')}</h3></div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }} className="stagger-children">
                        {bookings.map(b => (
                            <div key={b.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
                                <div>
                                    <h3 style={{ fontWeight: 700, marginBottom: 4 }}>{b.serviceName}</h3>
                                    <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{b.providerName}</p>
                                    <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-sm)', fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={12} /> {b.date}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} /> {b.time}</span>
                                    </div>

                                    <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-md)' }}>
                                        {b.status === 'confirmed' && (
                                            <button
                                                onClick={() => handleCancel(b.id)}
                                                className="btn btn-ghost btn-sm"
                                                style={{ color: 'var(--error-color)', padding: '4px 8px' }}
                                            >
                                                <XCircle size={14} style={{ marginRight: 4 }} />
                                                {t('booking.cancel')}
                                            </button>
                                        )}
                                        {b.status === 'completed' && !b.refundStatus && (
                                            <button
                                                onClick={() => handleRefundRequest(b.id)}
                                                className="btn btn-ghost btn-sm"
                                                style={{ padding: '4px 8px' }}
                                            >
                                                <RefreshCw size={14} style={{ marginRight: 4 }} />
                                                {t('booking.requestRefund')}
                                            </button>
                                        )}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <span className={`badge badge-${statusColors[b.status] || 'primary'}`}>{t(`booking.status.${b.status}`)}</span>
                                    <div style={{ fontSize: 'var(--font-lg)', fontWeight: 800, marginTop: 'var(--space-sm)' }}>{b.totalAmount}€</div>
                                    {b.refundAmount !== undefined && b.refundAmount > 0 && (
                                        <div style={{ fontSize: 'var(--font-xs)', color: 'var(--success-color)', fontWeight: 600 }}>
                                            {t('booking.refunded')}: {b.refundAmount}€
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
