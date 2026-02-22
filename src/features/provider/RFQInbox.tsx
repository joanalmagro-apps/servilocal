import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, MapPin, Calendar, Send, DollarSign } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { submitQuote, getRFQsByCategory, getProviderById } from '@/services/api';
import type { RFQ, Provider } from '@/types';

export default function RFQInbox() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [selected, setSelected] = useState<string | null>(null);
    const [quoteForm, setQuoteForm] = useState({ price: '', description: '', timeline: '' });
    const [submitting, setSubmitting] = useState(false);
    const [openRFQs, setOpenRFQs] = useState<RFQ[]>([]);
    const [provider, setProvider] = useState<Provider | null>(null);

    useEffect(() => {
        if (!user) return;
        getProviderById(user.uid).then(prov => {
            if (!prov) return;
            setProvider(prov);
            if (prov.category) getRFQsByCategory(prov.category).then(setOpenRFQs);
        });
    }, [user]);

    const selectedRFQ = openRFQs.find(r => r.id === selected);

    const handleSubmitQuote = async () => {
        if (!selectedRFQ || !provider) return;
        setSubmitting(true);
        await submitQuote({
            rfqId: selectedRFQ.id,
            providerId: provider.uid,
            providerName: provider.businessName,
            providerRating: provider.rating,
            providerVerified: provider.verified,
            price: Number(quoteForm.price),
            description: quoteForm.description,
            timeline: quoteForm.timeline,
            materials: [],
        });
        setSubmitting(false);
        setQuoteForm({ price: '', description: '', timeline: '' });
        setSelected(null);
    };

    return (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xl)' }}>{t('provider.rfqs')}</h1>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-lg)' }}>
                {/* RFQ List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                    {openRFQs.map(r => (
                        <div key={r.id} className={`card card-hover ${selected === r.id ? 'card-glow' : ''}`} style={{ cursor: 'pointer', borderColor: selected === r.id ? 'var(--brand-primary)' : undefined }} onClick={() => setSelected(r.id)}>
                            <h3 style={{ fontWeight: 700, marginBottom: 4, fontSize: 'var(--font-md)' }}>{r.title}</h3>
                            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-sm)' }}>{r.description.slice(0, 100)}...</p>
                            <div style={{ display: 'flex', gap: 'var(--space-md)', fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
                                <span><MapPin size={12} style={{ display: 'inline', verticalAlign: '-2px' }} /> {r.city}</span>
                                <span><DollarSign size={12} style={{ display: 'inline', verticalAlign: '-2px' }} /> {r.estimatedBudget.min}–{r.estimatedBudget.max}€</span>
                            </div>
                        </div>
                    ))}
                    {openRFQs.length === 0 && <div className="empty-state"><FileText size={48} /><h3>No hay solicitudes pendientes</h3></div>}
                </div>

                {/* Quote Form */}
                <div>
                    {selectedRFQ ? (
                        <div className="card animate-fade-in" style={{ padding: 'var(--space-xl)', position: 'sticky', top: 'calc(var(--header-height) + var(--space-lg))' }}>
                            <h2 style={{ fontSize: 'var(--font-lg)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>Enviar presupuesto</h2>
                            <div className="card" style={{ background: 'var(--bg-glass)', marginBottom: 'var(--space-lg)', fontSize: 'var(--font-sm)' }}>
                                <strong>{selectedRFQ.title}</strong>
                                <p style={{ color: 'var(--text-tertiary)', marginTop: 4 }}>{selectedRFQ.description}</p>
                                {selectedRFQ.measurements && <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>📐 {selectedRFQ.measurements}</p>}
                                <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>📍 {selectedRFQ.address}, {selectedRFQ.city}</p>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                                <div className="input-group">
                                    <label>Precio total (€) *</label>
                                    <input className="input" type="number" value={quoteForm.price} onChange={e => setQuoteForm({ ...quoteForm, price: e.target.value })} placeholder="0" />
                                </div>
                                <div className="input-group">
                                    <label>Descripción del trabajo *</label>
                                    <textarea className="input" value={quoteForm.description} onChange={e => setQuoteForm({ ...quoteForm, description: e.target.value })} rows={4} placeholder="Detalla qué incluye tu presupuesto..." />
                                </div>
                                <div className="input-group">
                                    <label>Plazo estimado *</label>
                                    <input className="input" value={quoteForm.timeline} onChange={e => setQuoteForm({ ...quoteForm, timeline: e.target.value })} placeholder="Ej: 5-7 días laborables" />
                                </div>
                                <button className="btn btn-primary" onClick={handleSubmitQuote} disabled={submitting || !quoteForm.price || !quoteForm.description}>
                                    <Send size={14} /> {submitting ? t('common.loading') : 'Enviar presupuesto'}
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="card" style={{ textAlign: 'center', padding: 'var(--space-2xl)', color: 'var(--text-tertiary)' }}>
                            <FileText size={48} style={{ margin: '0 auto var(--space-md)', opacity: 0.3 }} />
                            <p>Selecciona una solicitud para enviar presupuesto</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
