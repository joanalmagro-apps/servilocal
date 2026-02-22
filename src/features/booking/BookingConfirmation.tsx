import { useTranslation } from 'react-i18next';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Calendar, ArrowRight } from 'lucide-react';

export default function BookingConfirmation() {
    const { bookingId } = useParams();
    const { t } = useTranslation();

    return (
        <div className="page-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - var(--header-height) - 200px)' }}>
            <div className="card animate-fade-in-up" style={{ textAlign: 'center', maxWidth: 480, padding: 'var(--space-2xl)' }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(0,184,148,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-lg)' }}>
                    <CheckCircle size={40} style={{ color: 'var(--brand-success)' }} />
                </div>
                <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>
                    {t('booking.confirmation.title')}
                </h1>
                <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>
                    {t('booking.confirmation.message')}
                </p>
                <div className="card" style={{ background: 'var(--bg-glass)', marginBottom: 'var(--space-lg)', textAlign: 'left' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-sm)' }}>
                        <span style={{ color: 'var(--text-tertiary)' }}>{t('booking.confirmation.bookingId')}</span>
                        <span style={{ fontWeight: 700, fontFamily: 'monospace' }}>{bookingId}</span>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-md)', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/my-bookings" className="btn btn-primary"><Calendar size={16} /> {t('booking.confirmation.viewBooking')}</Link>
                    <Link to="/" className="btn btn-ghost">{t('nav.home')} <ArrowRight size={16} /></Link>
                </div>
            </div>
        </div>
    );
}
