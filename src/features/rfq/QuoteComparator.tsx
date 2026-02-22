import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Star, CheckCircle, Clock, Package, Check, X } from 'lucide-react';
import { getQuotesByRFQ } from '@/services/api';
import type { Quote } from '@/types';

export default function QuoteComparator() {
    const { rfqId } = useParams();
    const { t } = useTranslation();
    const [quotes, setQuotes] = useState<Quote[]>([]);

    useEffect(() => {
        if (rfqId) getQuotesByRFQ(rfqId).then(setQuotes);
    }, [rfqId]);

    return (
        <div className="page-content">
            <div className="container" style={{ maxWidth: 1000, paddingTop: 'var(--space-xl)' }}>
                <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>{t('rfq.compareQuotes')}</h1>
                <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-xl)' }}>
                    {quotes.length} {t('rfq.quotes').toLowerCase()} recibidos
                </p>

                {quotes.length === 0 ? (
                    <div className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)' }}>
                        <Package size={48} style={{ color: 'var(--text-tertiary)', margin: '0 auto var(--space-md)' }} />
                        <h3>{t('rfq.noQuotes')}</h3>
                        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)' }}>{t('rfq.waitingQuotes')}</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(quotes.length, 3)}, 1fr)`, gap: 'var(--space-lg)' }}>
                        {quotes.map((q, i) => (
                            <div key={q.id} className={`card card-glow ${i === 0 ? 'animate-fade-in' : ''}`} style={{ display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
                                {i === 0 && (
                                    <div style={{ position: 'absolute', top: 12, right: -28, background: 'var(--brand-success)', color: '#fff', fontSize: 'var(--font-xs)', fontWeight: 700, padding: '2px 32px', transform: 'rotate(45deg)' }}>
                                        Mejor
                                    </div>
                                )}
                                <div style={{ marginBottom: 'var(--space-lg)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-sm)' }}>
                                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#fff' }}>
                                            {q.providerName.charAt(0)}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 700 }}>{q.providerName}</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 'var(--font-xs)' }}>
                                                <Star size={12} style={{ color: 'var(--brand-warning)', fill: 'var(--brand-warning)' }} />
                                                {q.providerRating}
                                                {q.providerVerified && <CheckCircle size={12} style={{ color: 'var(--brand-success)', marginLeft: 4 }} />}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div style={{ fontSize: 'var(--font-3xl)', fontWeight: 800, marginBottom: 'var(--space-sm)', color: 'var(--brand-primary-light)' }}>
                                    {q.price.toLocaleString()}€
                                </div>

                                <div style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-md)', lineHeight: 1.6, flex: 1 }}>
                                    {q.description}
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-sm)' }}>
                                    <Clock size={14} /> {q.timeline}
                                </div>

                                {q.materials.length > 0 && (
                                    <div style={{ marginBottom: 'var(--space-lg)' }}>
                                        <div style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--text-tertiary)', marginBottom: 'var(--space-xs)' }}>Materiales:</div>
                                        {q.materials.map((m, j) => (
                                            <div key={j} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-xs)', color: 'var(--text-secondary)', padding: '2px 0' }}>
                                                <span>{m.name}</span><span>{m.cost}€</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'auto' }}>
                                    <button
                                        className="btn btn-primary"
                                        style={{ flex: 1 }}
                                        onClick={async () => {
                                            try {
                                                const { startCheckoutSession } = await import('@/services/api');
                                                const successUrl = window.location.origin + `/booking-success?session_id={CHECKOUT_SESSION_ID}`;
                                                const cancelUrl = window.location.origin + `/rfq/${rfqId}/compare`;
                                                // Assuming a hypothetical quote creation function exists that returns a bookingId
                                                // We pass a dummy 'bookingId' based on quote ID here for testing
                                                const res = await startCheckoutSession(`booking_from_quote_${q.id}`, Math.round(q.price * 100), successUrl, cancelUrl);
                                                window.location.href = res.url;
                                            } catch (e) {
                                                console.error(e);
                                                alert(t('common.error'));
                                            }
                                        }}
                                    >
                                        <Check size={14} /> {t('rfq.acceptQuote')}
                                    </button>
                                    <button className="btn btn-ghost"><X size={14} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
