import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { FileText, Camera, Ruler, MapPin, Calendar, DollarSign, Check } from 'lucide-react';
import { createRFQ, getCategoryBySlug } from '@/services/api';
import type { Category } from '@/types';

export default function RFQForm() {
    const { categorySlug } = useParams();
    const { t } = useTranslation();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [cat, setCat] = useState<Category | undefined>();

    useEffect(() => {
        if (categorySlug) getCategoryBySlug(categorySlug).then(setCat);
    }, [categorySlug]);

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [measurements, setMeasurements] = useState('');
    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [preferredDate, setPreferredDate] = useState('');
    const [budgetMin, setBudgetMin] = useState('');
    const [budgetMax, setBudgetMax] = useState('');

    const handleSubmit = async () => {
        setLoading(true);
        const rfq = await createRFQ({
            customerId: user?.uid || 'guest',
            customerName: user?.displayName || 'Invitado',
            categoryId: cat?.id || '',
            categoryName: cat?.name || '',
            title,
            description,
            measurements,
            address,
            city,
            preferredDates: preferredDate ? [preferredDate] : [],
            estimatedBudget: { min: Number(budgetMin) || 0, max: Number(budgetMax) || 0 },
        });
        setLoading(false);
        navigate(`/my-rfqs`);
    };

    return (
        <div className="page-content">
            <div className="container" style={{ maxWidth: 640, paddingTop: 'var(--space-xl)' }}>
                <div className="steps">
                    {[{ n: 1, label: t('rfq.description'), icon: FileText }, { n: 2, label: t('rfq.measurements'), icon: Ruler }, { n: 3, label: t('rfq.budget'), icon: DollarSign }].map((s, i, arr) => (
                        <div key={s.n} style={{ display: 'contents' }}>
                            <div className={`step-item ${step > s.n ? 'completed' : step === s.n ? 'active' : ''}`}>
                                <div className="step-dot">{step > s.n ? <Check size={14} /> : s.n}</div>
                                <span>{s.label}</span>
                            </div>
                            {i < arr.length - 1 && <div className={`step-line ${step > s.n ? 'completed' : ''}`} />}
                        </div>
                    ))}
                </div>

                <div className="card" style={{ marginBottom: 'var(--space-md)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', background: 'var(--bg-glass)', padding: 'var(--space-md)' }}>
                    <span style={{ fontSize: '1.5rem' }}>{cat?.icon}</span>
                    <div>
                        <strong>{cat?.name}</strong>
                        <span className="badge badge-type-b" style={{ marginLeft: 'var(--space-sm)' }}>{t('categoryType.B')}</span>
                    </div>
                </div>

                {/* Step 1 — Describe */}
                {step === 1 && (
                    <div className="card animate-fade-in" style={{ padding: 'var(--space-xl)' }}>
                        <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>{t('rfq.description')}</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            <div className="input-group">
                                <label>Título corto *</label>
                                <input className="input" value={title} onChange={e => setTitle(e.target.value)} placeholder="Ej: Instalación eléctrica piso 80m²" />
                            </div>
                            <div className="input-group">
                                <label>{t('rfq.description')} *</label>
                                <textarea className="input" value={description} onChange={e => setDescription(e.target.value)} rows={5} placeholder="Describe lo que necesitas con el mayor detalle posible..." />
                            </div>
                            <div className="input-group">
                                <label>{t('rfq.photos')}</label>
                                <div style={{ padding: 'var(--space-xl)', border: '2px dashed var(--border-color)', borderRadius: 'var(--radius-lg)', textAlign: 'center', color: 'var(--text-tertiary)', cursor: 'pointer' }}>
                                    <Camera size={32} style={{ margin: '0 auto var(--space-sm)' }} />
                                    <p style={{ fontSize: 'var(--font-sm)' }}>Arrastra o haz clic para añadir fotos</p>
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-xl)' }}>
                            <button className="btn btn-primary" disabled={!title || !description} onClick={() => setStep(2)}>{t('common.next')}</button>
                        </div>
                    </div>
                )}

                {/* Step 2 — Location & measurements */}
                {step === 2 && (
                    <div className="card animate-fade-in" style={{ padding: 'var(--space-xl)' }}>
                        <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>{t('rfq.measurements')}</h2>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            <div className="input-group">
                                <label><Ruler size={14} style={{ display: 'inline', verticalAlign: '-2px' }} /> Medidas y detalles</label>
                                <textarea className="input" value={measurements} onChange={e => setMeasurements(e.target.value)} rows={3} placeholder="Ej: 80m², 3 habitaciones, 2 baños" />
                            </div>
                            <div className="input-group">
                                <label><MapPin size={14} style={{ display: 'inline', verticalAlign: '-2px' }} /> {t('rfq.address')} *</label>
                                <input className="input" value={address} onChange={e => setAddress(e.target.value)} placeholder="Dirección completa" />
                            </div>
                            <div className="input-group">
                                <label>{t('common.city')} *</label>
                                <input className="input" value={city} onChange={e => setCity(e.target.value)} placeholder="Ciudad" />
                            </div>
                            <div className="input-group">
                                <label><Calendar size={14} style={{ display: 'inline', verticalAlign: '-2px' }} /> {t('rfq.dates')}</label>
                                <input className="input" type="date" value={preferredDate} onChange={e => setPreferredDate(e.target.value)} />
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-xl)' }}>
                            <button className="btn btn-ghost" onClick={() => setStep(1)}>{t('common.back')}</button>
                            <button className="btn btn-primary" disabled={!address || !city} onClick={() => setStep(3)}>{t('common.next')}</button>
                        </div>
                    </div>
                )}

                {/* Step 3 — Budget & Submit */}
                {step === 3 && (
                    <div className="card animate-fade-in" style={{ padding: 'var(--space-xl)' }}>
                        <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>{t('rfq.budget')}</h2>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                            <div className="input-group">
                                <label>{t('rfq.budgetMin')} (€)</label>
                                <input className="input" type="number" value={budgetMin} onChange={e => setBudgetMin(e.target.value)} placeholder="0" />
                            </div>
                            <div className="input-group">
                                <label>{t('rfq.budgetMax')} (€)</label>
                                <input className="input" type="number" value={budgetMax} onChange={e => setBudgetMax(e.target.value)} placeholder="0" />
                            </div>
                        </div>
                        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', marginTop: 'var(--space-sm)' }}>
                            El presupuesto estimado ayuda a los profesionales a preparar propuestas más ajustadas.
                        </p>

                        <div className="card" style={{ marginTop: 'var(--space-lg)', background: 'var(--bg-glass)' }}>
                            <h4 style={{ fontSize: 'var(--font-sm)', fontWeight: 600, marginBottom: 'var(--space-sm)' }}>Resumen</h4>
                            <div style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                                <div><strong>Título:</strong> {title}</div>
                                <div><strong>Ubicación:</strong> {address}, {city}</div>
                                {measurements && <div><strong>Medidas:</strong> {measurements}</div>}
                                {(budgetMin || budgetMax) && <div><strong>Presupuesto:</strong> {budgetMin || '?'}€ — {budgetMax || '?'}€</div>}
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-xl)' }}>
                            <button className="btn btn-ghost" onClick={() => setStep(2)}>{t('common.back')}</button>
                            <button className="btn btn-primary btn-lg" onClick={handleSubmit} disabled={loading}>
                                {loading ? t('common.loading') : t('rfq.submit')}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
