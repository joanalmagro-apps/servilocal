import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar, User, CreditCard, Check, Clock, AlertTriangle } from 'lucide-react';
import { getServiceById, getProviderById, createBooking } from '@/services/api';
import type { Service, Provider } from '@/types';

const TIME_SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00'];

export default function BookingFlow() {
    const { providerId, serviceId } = useParams();
    const { t } = useTranslation();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [service, setService] = useState<Service | null>(null);
    const [provider, setProvider] = useState<Provider | null>(null);
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [name, setName] = useState(user?.displayName || '');
    const [email, setEmail] = useState(user?.email || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [notes, setNotes] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (serviceId) getServiceById(serviceId).then(s => setService(s || null));
        if (providerId) getProviderById(providerId).then(p => setProvider(p || null));
    }, [serviceId, providerId]);

    const deposit = service && service.depositRequired ? Math.round(service.price * service.depositPercent / 100 * 100) / 100 : 0;

    const handleConfirm = async () => {
        if (!service || !provider) return;
        setLoading(true);
        const booking = await createBooking({
            serviceId: service.id,
            serviceName: service.name,
            providerId: provider.uid,
            providerName: provider.businessName,
            customerId: user?.uid,
            guestName: !user ? name : undefined,
            guestEmail: !user ? email : undefined,
            guestPhone: !user ? phone : undefined,
            date, time,
            duration: service.duration,
            totalAmount: service.price,
            depositAmount: deposit,
            cancellationPolicy: provider.settings.cancellationPolicy,
            notes,
        });
        setLoading(false);
        navigate(`/booking-confirmed/${booking.id}`);
    };

    if (!service || !provider) return <div className="page-content container">{t('common.loading')}</div>;

    // Generate next 14 dates
    const dates: string[] = [];
    for (let i = 1; i <= 14; i++) {
        const d = new Date();
        d.setDate(d.getDate() + i);
        dates.push(d.toISOString().split('T')[0]);
    }

    const formatDate = (d: string) => {
        const dt = new Date(d);
        return dt.toLocaleDateString('es-ES', { weekday: 'short', day: 'numeric', month: 'short' });
    };

    return (
        <div className="page-content">
            <div className="container" style={{ maxWidth: 680, paddingTop: 'var(--space-xl)' }}>
                {/* Steps indicator */}
                <div className="steps">
                    <div className={`step-item ${step >= 1 ? (step > 1 ? 'completed' : 'active') : ''}`}>
                        <div className="step-dot">{step > 1 ? <Check size={14} /> : '1'}</div>
                        <span>{t('booking.step1')}</span>
                    </div>
                    <div className={`step-line ${step > 1 ? 'completed' : step === 1 ? '' : ''}`} />
                    <div className={`step-item ${step >= 2 ? (step > 2 ? 'completed' : 'active') : ''}`}>
                        <div className="step-dot">{step > 2 ? <Check size={14} /> : '2'}</div>
                        <span>{t('booking.step2')}</span>
                    </div>
                    <div className={`step-line ${step > 2 ? 'completed' : ''}`} />
                    <div className={`step-item ${step >= 3 ? 'active' : ''}`}>
                        <div className="step-dot">3</div>
                        <span>{t('booking.step3')}</span>
                    </div>
                </div>

                {/* Step 1 — Service + Date */}
                {step === 1 && (
                    <div className="card animate-fade-in" style={{ padding: 'var(--space-xl)' }}>
                        <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                            <Calendar size={20} style={{ color: 'var(--brand-primary-light)' }} /> {t('booking.step1')}
                        </h2>
                        <div className="card" style={{ marginBottom: 'var(--space-lg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-glass)' }}>
                            <div>
                                <h3 style={{ fontWeight: 600 }}>{service.name}</h3>
                                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{provider.businessName}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: 'var(--font-xl)', fontWeight: 800 }}>{service.price}€</div>
                                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} /> {service.duration} min</div>
                            </div>
                        </div>

                        <div className="input-group" style={{ marginBottom: 'var(--space-lg)' }}>
                            <label>{t('booking.selectDate')}</label>
                            <div style={{ display: 'flex', gap: 'var(--space-sm)', overflowX: 'auto', paddingBottom: 'var(--space-sm)' }}>
                                {dates.map(d => (
                                    <button key={d} className={`btn ${date === d ? 'btn-primary' : 'btn-secondary'}`} style={{ minWidth: 80, flexDirection: 'column', padding: '8px 12px' }} onClick={() => setDate(d)}>
                                        <span style={{ fontSize: 'var(--font-xs)', textTransform: 'capitalize' }}>{formatDate(d)}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {date && (
                            <div className="input-group animate-fade-in">
                                <label>{t('common.time')}</label>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))', gap: 'var(--space-sm)' }}>
                                    {TIME_SLOTS.map(slot => (
                                        <button key={slot} className={`btn btn-sm ${time === slot ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setTime(slot)}>
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'var(--space-xl)' }}>
                            <button className="btn btn-primary" disabled={!date || !time} onClick={() => setStep(2)}>
                                {t('common.next')}
                            </button>
                        </div>
                    </div>
                )}

                {/* Step 2 — Contact */}
                {step === 2 && (
                    <div className="card animate-fade-in" style={{ padding: 'var(--space-xl)' }}>
                        <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                            <User size={20} style={{ color: 'var(--brand-primary-light)' }} /> {t('booking.step2')}
                        </h2>
                        {!user && <p className="badge badge-info" style={{ marginBottom: 'var(--space-lg)', padding: '8px 12px' }}>{t('booking.guestBooking')}</p>}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            <div className="input-group">
                                <label>{t('booking.name')} *</label>
                                <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre" />
                            </div>
                            <div className="input-group">
                                <label>{t('booking.email')} *</label>
                                <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="email@ejemplo.com" />
                            </div>
                            <div className="input-group">
                                <label>{t('booking.phone')} *</label>
                                <input className="input" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+34 600 000 000" />
                            </div>
                            <div className="input-group">
                                <label>{t('booking.notes')}</label>
                                <textarea className="input" value={notes} onChange={e => setNotes(e.target.value)} rows={3} />
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-xl)' }}>
                            <button className="btn btn-ghost" onClick={() => setStep(1)}>{t('common.back')}</button>
                            <button className="btn btn-primary" disabled={!name || !email || !phone} onClick={() => setStep(3)}>{t('common.next')}</button>
                        </div>
                    </div>
                )}

                {/* Step 3 — Confirm & Pay */}
                {step === 3 && (
                    <div className="card animate-fade-in" style={{ padding: 'var(--space-xl)' }}>
                        <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                            <CreditCard size={20} style={{ color: 'var(--brand-primary-light)' }} /> {t('booking.step3')}
                        </h2>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            <div className="card" style={{ background: 'var(--bg-glass)' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Servicio</span>
                                    <span style={{ fontWeight: 600 }}>{service.name}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>Profesional</span>
                                    <span style={{ fontWeight: 600 }}>{provider.businessName}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{t('common.date')}</span>
                                    <span style={{ fontWeight: 600 }}>{formatDate(date)} - {time}</span>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
                                    <span style={{ color: 'var(--text-secondary)' }}>{t('common.duration')}</span>
                                    <span style={{ fontWeight: 600 }}>{service.duration} min</span>
                                </div>
                                <div style={{ height: 1, background: 'var(--border-color)', margin: 'var(--space-sm) 0' }} />
                                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <span style={{ fontWeight: 700 }}>{t('booking.total')}</span>
                                    <span style={{ fontWeight: 800, fontSize: 'var(--font-xl)' }}>{service.price}€</span>
                                </div>
                                {deposit > 0 && (
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-xs)' }}>
                                        <span style={{ color: 'var(--brand-warning)', fontWeight: 600, fontSize: 'var(--font-sm)' }}>{t('booking.deposit')} ({service.depositPercent}%)</span>
                                        <span style={{ color: 'var(--brand-warning)', fontWeight: 700 }}>{deposit}€</span>
                                    </div>
                                )}
                            </div>

                            <div className="card" style={{ background: 'rgba(225,112,85,0.05)', borderColor: 'rgba(225,112,85,0.2)', display: 'flex', gap: 'var(--space-sm)', alignItems: 'flex-start', padding: 'var(--space-md)' }}>
                                <AlertTriangle size={18} style={{ color: 'var(--brand-warning)', flexShrink: 0, marginTop: 2 }} />
                                <div>
                                    <div style={{ fontWeight: 600, fontSize: 'var(--font-sm)', marginBottom: 2 }}>{t('booking.cancellationPolicy')}</div>
                                    <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{provider.settings.cancellationPolicy.description}</p>
                                </div>
                            </div>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'var(--space-xl)' }}>
                            <button className="btn btn-ghost" onClick={() => setStep(2)}>{t('common.back')}</button>
                            <button className="btn btn-primary btn-lg" onClick={handleConfirm} disabled={loading}>
                                {loading ? t('common.loading') : deposit > 0 ? `${t('booking.payDeposit')} ${deposit}€` : t('booking.bookNow')}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
