import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { createProvider, getCategories } from '@/services/api';
import type { Category } from '@/types';
import { Building2, MapPin, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function ProviderOnboarding() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState<Category[]>([]);

    const [formData, setFormData] = useState({
        businessName: '',
        category: '',
        shortDescription: '',
        description: '',
        phone: '',
        address: '',
        city: '',
        province: '',
        postalCode: '',
        acceptTerms: false
    });

    useEffect(() => {
        getCategories().then(setCategories);
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const value = e.target.type === 'checkbox' ? (e.target as HTMLInputElement).checked : e.target.value;
        setFormData(prev => ({ ...prev, [e.target.name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (step < 3) {
            setStep(s => s + 1);
            return;
        }

        if (!user || !formData.acceptTerms) return;

        setLoading(true);
        try {
            await createProvider(user.uid, {
                businessName: formData.businessName,
                category: formData.category,
                categoryType: categories.find(c => c.slug === formData.category)?.type || 'A',
                shortDescription: formData.shortDescription,
                description: formData.description,
                phone: formData.phone,
                email: user.email || '',
                location: {
                    address: formData.address,
                    city: formData.city,
                    province: formData.province,
                    postalCode: formData.postalCode,
                    lat: 40.4168, // Default Madrid
                    lng: -3.7038
                }
            });
            navigate('/provider');
        } catch (error) {
            console.error('Error creating provider profile:', error);
            alert('Hubo un error al crear tu perfil. Por favor, inténtalo de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    const isStep1Valid = formData.businessName.length > 2 && formData.category !== '';
    const isStep2Valid = formData.phone.length > 6 && formData.city.length > 2;
    const isStep3Valid = formData.acceptTerms;

    const canAdvance = (step === 1 && isStep1Valid) || (step === 2 && isStep2Valid) || (step === 3 && isStep3Valid);

    return (
        <div className="page-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - var(--header-height))', background: 'var(--bg-secondary)', padding: 'var(--space-2xl) var(--space-md)', position: 'relative', overflow: 'hidden' }}>
            {/* Background Orbs */}
            <div className="hero-orb hero-orb-1" style={{ width: '40vw', height: '40vw', top: '-10%', left: '-10%' }} />
            <div className="hero-orb hero-orb-2" style={{ width: '50vw', height: '50vw', top: '20%', right: '-20%' }} />

            <div className="card animate-fade-in-up" style={{ width: '100%', maxWidth: 640, padding: 'var(--space-3xl) var(--space-2xl)', background: 'var(--bg-glass)', backdropFilter: 'blur(24px)', border: '1px solid rgba(255,255,255,0.05)', position: 'relative', zIndex: 10 }}>
                {/* Steps Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-3xl)', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: 20, left: 10, right: 10, height: 2, background: 'var(--bg-primary)', zIndex: 0 }} />
                    <div style={{ position: 'absolute', top: 20, left: 10, width: `${(step - 1) * 50}%`, height: 2, background: 'linear-gradient(90deg, var(--brand-primary), var(--brand-secondary))', zIndex: 0, transition: 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)' }} />

                    {[
                        { num: 1, label: 'Negocio', icon: <Building2 size={20} /> },
                        { num: 2, label: 'Contacto', icon: <MapPin size={20} /> },
                        { num: 3, label: 'Finalizar', icon: <CheckCircle2 size={20} /> }
                    ].map(s => (
                        <div key={s.num} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 1, gap: 'var(--space-sm)' }}>
                            <div style={{
                                width: 44, height: 44, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                background: step >= s.num ? 'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))' : 'var(--bg-card)',
                                color: step >= s.num ? 'white' : 'var(--text-tertiary)',
                                border: `2px solid ${step >= s.num ? 'transparent' : 'var(--border-color)'}`,
                                boxShadow: step >= s.num ? '0 4px 12px rgba(108, 92, 231, 0.3)' : 'none',
                                transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
                            }}>
                                {s.icon}
                            </div>
                            <span style={{ fontSize: 'var(--font-sm)', fontWeight: step >= s.num ? 700 : 500, color: step >= s.num ? 'var(--text-primary)' : 'var(--text-tertiary)', transition: 'color 0.3s ease' }}>
                                {s.label}
                            </span>
                        </div>
                    ))}
                </div>

                <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>
                    <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xs)' }}>
                        {step === 1 && 'Crea tu perfil profesional'}
                        {step === 2 && '¿Dónde ofreces tus servicios?'}
                        {step === 3 && 'Último paso'}
                    </h1>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        {step === 1 && 'Cuéntanos sobre tu negocio para que los clientes te encuentren.'}
                        {step === 2 && 'Necesitamos estos datos para mostrarte a clientes locales.'}
                        {step === 3 && 'Configura tu disponibilidad y empieza a recibir reservas.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                    {step === 1 && (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            <div className="input-group">
                                <label>Nombre de tu negocio o marca <span style={{ color: 'var(--brand-danger)' }}>*</span></label>
                                <input className="input" name="businessName" value={formData.businessName} onChange={handleChange} placeholder="Ej: Reformas Martínez" required />
                            </div>
                            <div className="input-group">
                                <label>Especialidad principal <span style={{ color: 'var(--brand-danger)' }}>*</span></label>
                                <select className="input" name="category" value={formData.category} onChange={handleChange} required>
                                    <option value="">Selecciona una categoría...</option>
                                    {categories.map(c => (
                                        <option key={c.id} value={c.slug}>{c.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="input-group">
                                <label>Eslogan o resumen corto</label>
                                <input className="input" name="shortDescription" value={formData.shortDescription} onChange={handleChange} placeholder="Ej: Expertos en fontanería urgente 24h" maxLength={100} />
                                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', alignSelf: 'flex-end' }}>{formData.shortDescription.length}/100</span>
                            </div>
                            <div className="input-group">
                                <label>Descripción completa de tus servicios</label>
                                <textarea className="input" name="description" value={formData.description} onChange={handleChange} placeholder="Describe tus años de experiencia, qué te hace diferente..." rows={4} />
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            <div className="input-group">
                                <label>Teléfono de contacto <span style={{ color: 'var(--brand-danger)' }}>*</span></label>
                                <input className="input" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="+34 600 000 000" required />
                            </div>
                            <div className="input-group">
                                <label>Dirección física (Local o base de operaciones)</label>
                                <input className="input" name="address" value={formData.address} onChange={handleChange} placeholder="Calle Ejemplo, 12" />
                            </div>
                            <div className="grid-2">
                                <div className="input-group">
                                    <label>Ciudad <span style={{ color: 'var(--brand-danger)' }}>*</span></label>
                                    <input className="input" name="city" value={formData.city} onChange={handleChange} placeholder="Madrid" required />
                                </div>
                                <div className="input-group">
                                    <label>Provincia</label>
                                    <input className="input" name="province" value={formData.province} onChange={handleChange} placeholder="Madrid" />
                                </div>
                            </div>
                            <div className="input-group" style={{ width: '50%' }}>
                                <label>Código Postal</label>
                                <input className="input" name="postalCode" value={formData.postalCode} onChange={handleChange} placeholder="28001" />
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xl)' }}>
                            <div className="card" style={{ background: 'rgba(108,92,231,0.05)', borderColor: 'rgba(108,92,231,0.2)' }}>
                                <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                                    <Clock size={24} style={{ color: 'var(--brand-primary)' }} />
                                    <div>
                                        <h3 style={{ fontWeight: 600, marginBottom: 'var(--space-xs)' }}>Horario por defecto</h3>
                                        <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
                                            Te configuraremos un horario inicial de <strong>Lunes a Viernes de 09:00 a 18:00</strong>.
                                            Podrás modificar tus horarios exactos, descansos y vacaciones desde tu panel de control una vez finalizado el registro.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-sm)', cursor: 'pointer' }}>
                                <input type="checkbox" name="acceptTerms" checked={formData.acceptTerms} onChange={handleChange} style={{ marginTop: 4 }} required />
                                <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>
                                    He leído y acepto los <a href="#" style={{ color: 'var(--brand-primary)' }}>Términos de Servicio para Proveedores</a> y la <a href="#" style={{ color: 'var(--brand-primary)' }}>Política de Privacidad</a> de Servilocal. Entiendo mis obligaciones fiscales.
                                </span>
                            </label>
                        </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'var(--space-md)', marginTop: 'var(--space-xl)' }}>
                        <button type="button" className="btn btn-secondary btn-lg" onClick={() => setStep(s => Math.max(1, s - 1))} style={{ opacity: step === 1 ? 0 : 1, pointerEvents: step === 1 ? 'none' : 'auto' }}>
                            Atrás
                        </button>
                        <button type="submit" className="btn btn-primary btn-lg" disabled={!canAdvance || loading} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                            {loading ? t('common.loading') : step === 3 ? 'Finalizar y Entrar' : 'Continuar'}
                            {!loading && step < 3 && <ArrowRight size={18} />}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
