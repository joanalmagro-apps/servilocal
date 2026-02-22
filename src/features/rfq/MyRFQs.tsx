import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { FileText, MessageSquare, ArrowRight } from 'lucide-react';
import { getRFQsByCustomer } from '@/services/api';
import type { RFQ } from '@/types';

const statusColors: Record<string, string> = { open: 'info', quoted: 'warning', accepted: 'success', expired: 'error', cancelled: 'error' };

export default function MyRFQs() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [rfqs, setRFQs] = useState<RFQ[]>([]);

    useEffect(() => {
        if (user) getRFQsByCustomer(user.uid).then(setRFQs);
    }, [user]);

    if (!user) return <div className="page-content container" style={{ textAlign: 'center', padding: '80px 0' }}>Inicia sesión para ver tus presupuestos</div>;

    return (
        <div className="page-content">
            <div className="container" style={{ maxWidth: 800, paddingTop: 'var(--space-xl)' }}>
                <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xl)' }}>{t('nav.myRFQs')}</h1>
                {rfqs.length === 0 ? (
                    <div className="empty-state"><FileText size={64} /><h3>No hay solicitudes</h3></div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                        {rfqs.map(r => (
                            <div key={r.id} className="card card-hover" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
                                <div style={{ flex: 1 }}>
                                    <h3 style={{ fontWeight: 700, marginBottom: 4 }}>{r.title}</h3>
                                    <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{r.categoryName} · {r.city}</p>
                                    <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-sm)', fontSize: 'var(--font-xs)' }}>
                                        <span className={`badge badge-${statusColors[r.status]}`}>{t(`rfq.status.${r.status}`)}</span>
                                        {r.quotesCount > 0 && <span className="badge badge-primary"><MessageSquare size={10} /> {r.quotesCount} presupuestos</span>}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-sm)' }}>
                                        {r.estimatedBudget.min}€ — {r.estimatedBudget.max}€
                                    </div>
                                    {r.quotesCount > 0 && (
                                        <Link to={`/rfq/${r.id}/quotes`} className="btn btn-primary btn-sm">
                                            Ver presupuestos <ArrowRight size={14} />
                                        </Link>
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
