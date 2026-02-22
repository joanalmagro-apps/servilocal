import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Calendar, FileText, Star, CreditCard, Clock, AlertCircle, Check, X, ShoppingBag, TrendingUp, ArrowRight, Package, Users, Zap } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getBookingsByProvider, getReviewsByProvider, getRFQsByCategory, getProviderById, respondToRefund, getOrdersByProvider } from '@/services/api';
import type { Booking, Review, Provider, Order } from '@/types';

export default function ProviderDashboard() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [provBookings, setBookings] = useState<Booking[]>([]);
    const [provReviews, setReviews] = useState<Review[]>([]);
    const [pendingRFQs, setPendingRFQs] = useState(0);
    const [provider, setProvider] = useState<Provider | null>(null);
    const [provOrders, setOrders] = useState<Order[]>([]);

    const refreshData = (provId: string) => {
        getBookingsByProvider(provId).then(setBookings);
        getReviewsByProvider(provId).then(setReviews);
        if (provider?.category) getRFQsByCategory(provider.category).then(r => setPendingRFQs(r.length));
        getOrdersByProvider(provId).then(setOrders);
    };

    useEffect(() => {
        if (!user) return;
        getProviderById(user.uid).then(prov => {
            if (!prov) {
                window.location.href = '/provider/onboard';
                return;
            }
            setProvider(prov);
            refreshData(prov.uid);
        });
    }, [user]);

    const handleRefundResponse = async (bookingId: string, approve: boolean) => {
        try {
            await respondToRefund(bookingId, approve);
            if (provider) refreshData(provider.uid);
        } catch (error) {
            alert('Error al procesar la solicitud');
        }
    };

    const totalEarnings = provBookings.reduce((sum, b) => sum + (b.status !== 'cancelled' ? b.totalAmount : 0), 0);
    const avgRating = provReviews.length ? (provReviews.reduce((sum, r) => sum + r.rating, 0) / provReviews.length).toFixed(1) : '—';
    const refundRequests = provBookings.filter(b => b.status === 'refund_requested');

    return (
        <div className="dashboard-page animate-fade-in">
            {/* Welcome Banner */}
            <div className="dash-welcome">
                <div className="dash-welcome-content">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                        <Zap size={20} style={{ color: 'var(--brand-primary-light)' }} />
                        <span style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--brand-primary-light)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Panel de control</span>
                    </div>
                    <h1 className="dash-title">Hola, {provider?.businessName || user?.displayName || 'Profesional'} 👋</h1>
                    <p className="dash-subtitle">Aquí tienes un resumen de tu actividad.</p>
                </div>
                <div className="dash-welcome-actions">
                    <Link to="/provider/catalog" className="btn btn-primary"><Package size={16} /> Mi catálogo</Link>
                    <Link to="/provider/services" className="btn btn-ghost"><Calendar size={16} /> Servicios</Link>
                </div>
                <div className="dash-welcome-orb dash-welcome-orb-1" />
                <div className="dash-welcome-orb dash-welcome-orb-2" />
            </div>

            {/* Refund Requests Alert */}
            {refundRequests.length > 0 && (
                <div className="dash-alert">
                    <h3><AlertCircle size={18} /> {refundRequests.length} solicitud{refundRequests.length > 1 ? 'es' : ''} de reembolso</h3>
                    {refundRequests.map(b => (
                        <div key={b.id} className="dash-alert-item">
                            <div>
                                <div style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{b.serviceName} — {b.totalAmount}€</div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{b.cancellationReason}</div>
                            </div>
                            <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                                <button onClick={() => handleRefundResponse(b.id, true)} className="btn btn-sm" style={{ background: 'var(--brand-success)', color: '#fff' }}><Check size={14} /> Aprobar</button>
                                <button onClick={() => handleRefundResponse(b.id, false)} className="btn btn-sm btn-ghost"><X size={14} /> Rechazar</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {/* KPI Cards */}
            <div className="dash-kpi-grid">
                <div className="dash-kpi dash-kpi-earnings">
                    <div className="dash-kpi-icon"><CreditCard size={20} /></div>
                    <div className="dash-kpi-value">{totalEarnings}€</div>
                    <div className="dash-kpi-label">{t('provider.totalEarnings')}</div>
                    <TrendingUp size={14} className="dash-kpi-trend" />
                </div>
                <div className="dash-kpi dash-kpi-bookings">
                    <div className="dash-kpi-icon"><Calendar size={20} /></div>
                    <div className="dash-kpi-value">{provBookings.length}</div>
                    <div className="dash-kpi-label">{t('nav.myBookings')}</div>
                </div>
                <div className="dash-kpi dash-kpi-orders">
                    <div className="dash-kpi-icon"><ShoppingBag size={20} /></div>
                    <div className="dash-kpi-value">{provOrders.length}</div>
                    <div className="dash-kpi-label">Pedidos</div>
                </div>
                <div className="dash-kpi dash-kpi-rfqs">
                    <div className="dash-kpi-icon"><FileText size={20} /></div>
                    <div className="dash-kpi-value">{pendingRFQs}</div>
                    <div className="dash-kpi-label">{t('provider.pendingRFQs')}</div>
                </div>
                <div className="dash-kpi dash-kpi-rating">
                    <div className="dash-kpi-icon"><Star size={20} /></div>
                    <div className="dash-kpi-value">{avgRating}</div>
                    <div className="dash-kpi-label">{t('reviews.averageRating')}</div>
                </div>
            </div>

            {/* Stripe Connect */}
            <div className="dash-stripe-banner">
                <div>
                    <h3><CreditCard size={18} /> Pagos con Stripe</h3>
                    <p>Conecta tu cuenta para recibir pagos de clientes automáticamente.</p>
                </div>
                <button
                    className="btn btn-primary"
                    onClick={async () => {
                        try {
                            const { connectStripeAccount } = await import('@/services/api');
                            const returnUrl = window.location.origin + '/provider/dashboard?stripe_refresh=true';
                            const refreshUrl = window.location.origin + '/provider/dashboard?stripe_success=true';
                            const res = await connectStripeAccount(returnUrl, refreshUrl);
                            window.location.href = res.url;
                        } catch (e) {
                            console.error(e);
                            alert('Error al conectar con Stripe');
                        }
                    }}
                >Conectar con Stripe <ArrowRight size={14} /></button>
            </div>

            {/* Two-column content */}
            <div className="dash-two-col">
                {/* Bookings */}
                <div className="dash-card">
                    <div className="dash-card-header">
                        <h3><Calendar size={16} /> Próximas reservas</h3>
                        <Link to="/provider/bookings" className="dash-card-link">Ver todas <ArrowRight size={14} /></Link>
                    </div>
                    {provBookings.length === 0 ? (
                        <div className="dash-empty">
                            <Calendar size={32} />
                            <p>{t('provider.noBookings')}</p>
                        </div>
                    ) : (
                        <div className="dash-list">
                            {provBookings.slice(0, 5).map(b => (
                                <div key={b.id} className="dash-list-item">
                                    <div>
                                        <div style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{b.serviceName}</div>
                                        <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <Clock size={10} /> {b.date} {b.time}
                                        </div>
                                    </div>
                                    <span className={`badge badge-${statusColors[b.status] || 'success'}`}>
                                        {t(`booking.status.${b.status}`)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Reviews */}
                <div className="dash-card">
                    <div className="dash-card-header">
                        <h3><Star size={16} /> Últimas reseñas</h3>
                        <span className="dash-card-link">{provReviews.length} total</span>
                    </div>
                    {provReviews.length === 0 ? (
                        <div className="dash-empty">
                            <Star size={32} />
                            <p>Aún no tienes reseñas</p>
                        </div>
                    ) : (
                        <div className="dash-list">
                            {provReviews.slice(0, 4).map(r => (
                                <div key={r.id} className="dash-review-item">
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                                        <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{r.authorName}</span>
                                        <div style={{ display: 'flex', gap: 2 }}>
                                            {[1, 2, 3, 4, 5].map(i => <Star key={i} size={11} style={{ color: i <= r.rating ? 'var(--brand-warning)' : 'var(--text-tertiary)', fill: i <= r.rating ? 'var(--brand-warning)' : 'none' }} />)}
                                        </div>
                                    </div>
                                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.text}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            <style>{`
        /* Welcome Banner */
        .dash-welcome {
          position: relative; overflow: hidden;
          background: linear-gradient(135deg, rgba(108,92,231,0.15), rgba(0,206,201,0.08));
          border: 1px solid rgba(108,92,231,0.2); border-radius: var(--radius-lg);
          padding: var(--space-2xl); margin-bottom: var(--space-xl);
          display: flex; justify-content: space-between; align-items: center;
        }
        .dash-welcome-content { position: relative; z-index: 1; }
        .dash-title { font-size: var(--font-2xl); font-weight: 800; margin-bottom: var(--space-xs); }
        .dash-subtitle { color: var(--text-secondary); font-size: var(--font-sm); }
        .dash-welcome-actions { display: flex; gap: var(--space-sm); position: relative; z-index: 1; }
        .dash-welcome-orb {
          position: absolute; border-radius: 50%; filter: blur(60px); opacity: 0.3; pointer-events: none;
          animation: floatOrb 12s ease-in-out infinite;
        }
        .dash-welcome-orb-1 { width: 200px; height: 200px; top: -50px; right: 100px; background: rgba(108,92,231,0.5); }
        .dash-welcome-orb-2 { width: 150px; height: 150px; bottom: -30px; right: 0; background: rgba(0,206,201,0.4); animation-delay: -6s; }

        /* Alert */
        .dash-alert {
          background: rgba(255,191,0,0.06); border: 1px solid rgba(255,191,0,0.25);
          border-radius: var(--radius-lg); padding: var(--space-lg); margin-bottom: var(--space-xl);
        }
        .dash-alert h3 {
          font-size: var(--font-sm); font-weight: 700; color: var(--brand-warning);
          display: flex; align-items: center; gap: var(--space-sm); margin-bottom: var(--space-md);
        }
        .dash-alert-item {
          display: flex; justify-content: space-between; align-items: center;
          padding: var(--space-sm); background: var(--bg-card); border-radius: var(--radius-md);
          margin-top: var(--space-sm);
        }

        /* KPI Grid */
        .dash-kpi-grid {
          display: grid; grid-template-columns: repeat(5, 1fr); gap: var(--space-md);
          margin-bottom: var(--space-xl);
        }
        .dash-kpi {
          background: var(--bg-card); border: 1px solid var(--border-color);
          border-radius: var(--radius-lg); padding: var(--space-lg);
          position: relative; overflow: hidden;
          transition: all var(--duration-normal) var(--ease-out);
        }
        .dash-kpi:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
        .dash-kpi-icon {
          width: 36px; height: 36px; border-radius: var(--radius-md);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: var(--space-sm);
        }
        .dash-kpi-earnings .dash-kpi-icon { background: rgba(16,185,129,0.15); color: var(--brand-success); }
        .dash-kpi-bookings .dash-kpi-icon { background: rgba(108,92,231,0.15); color: var(--brand-primary-light); }
        .dash-kpi-orders .dash-kpi-icon { background: rgba(0,206,201,0.15); color: var(--brand-secondary); }
        .dash-kpi-rfqs .dash-kpi-icon { background: rgba(253,121,168,0.15); color: var(--brand-accent); }
        .dash-kpi-rating .dash-kpi-icon { background: rgba(255,191,0,0.15); color: var(--brand-warning); }
        .dash-kpi-value { font-size: var(--font-2xl); font-weight: 800; margin-bottom: 2px; }
        .dash-kpi-earnings .dash-kpi-value { color: var(--brand-success); }
        .dash-kpi-label { font-size: var(--font-xs); color: var(--text-tertiary); }
        .dash-kpi-trend {
          position: absolute; top: var(--space-md); right: var(--space-md);
          color: var(--brand-success); opacity: 0.5;
        }

        /* Stripe Banner */
        .dash-stripe-banner {
          background: var(--bg-card); border: 1px solid var(--border-color);
          border-radius: var(--radius-lg); padding: var(--space-lg) var(--space-xl);
          display: flex; justify-content: space-between; align-items: center;
          margin-bottom: var(--space-xl);
        }
        .dash-stripe-banner h3 {
          font-size: var(--font-md); font-weight: 700; display: flex; align-items: center;
          gap: var(--space-sm); margin-bottom: var(--space-xs);
        }
        .dash-stripe-banner p { color: var(--text-tertiary); font-size: var(--font-sm); }

        /* Two-column */
        .dash-two-col { display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-xl); }
        .dash-card {
          background: var(--bg-card); border: 1px solid var(--border-color);
          border-radius: var(--radius-lg); overflow: hidden;
        }
        .dash-card-header {
          display: flex; justify-content: space-between; align-items: center;
          padding: var(--space-lg); border-bottom: 1px solid var(--border-color);
        }
        .dash-card-header h3 {
          font-size: var(--font-md); font-weight: 700; display: flex; align-items: center;
          gap: var(--space-sm);
        }
        .dash-card-header h3 svg { color: var(--brand-primary-light); }
        .dash-card-link {
          font-size: var(--font-xs); font-weight: 600; color: var(--brand-primary-light);
          display: flex; align-items: center; gap: 4px; text-decoration: none;
        }
        .dash-list { padding: var(--space-sm); }
        .dash-list-item {
          display: flex; justify-content: space-between; align-items: center;
          padding: var(--space-sm) var(--space-md);
          border-radius: var(--radius-md);
          transition: background var(--duration-fast);
        }
        .dash-list-item:hover { background: var(--bg-tertiary); }
        .dash-review-item {
          padding: var(--space-sm) var(--space-md);
          border-radius: var(--radius-md);
          transition: background var(--duration-fast);
        }
        .dash-review-item:hover { background: var(--bg-tertiary); }
        .dash-empty {
          padding: var(--space-2xl); text-align: center; color: var(--text-tertiary);
          display: flex; flex-direction: column; align-items: center; gap: var(--space-sm);
        }
        .dash-empty svg { opacity: 0.3; }
        .dash-empty p { font-size: var(--font-sm); }

        @media (max-width: 1024px) {
          .dash-kpi-grid { grid-template-columns: repeat(3, 1fr); }
        }
        @media (max-width: 768px) {
          .dash-welcome { flex-direction: column; align-items: flex-start; gap: var(--space-lg); }
          .dash-kpi-grid { grid-template-columns: repeat(2, 1fr); }
          .dash-two-col { grid-template-columns: 1fr; }
          .dash-stripe-banner { flex-direction: column; text-align: center; gap: var(--space-md); }
        }
      `}</style>
        </div>
    );
}

const statusColors: Record<string, string> = {
    pending: 'warning',
    confirmed: 'success',
    completed: 'info',
    cancelled: 'error',
    refund_requested: 'warning'
};
