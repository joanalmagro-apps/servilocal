import { useTranslation } from 'react-i18next';
import { CheckCircle } from 'lucide-react';

export default function FeesPage() {
    const { t } = useTranslation();
    return (
        <div className="page-content">
            <div className="container" style={{ maxWidth: 800 }}>
                <div style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)', paddingTop: 'var(--space-xl)' }}>
                    <h1 style={{ fontSize: 'var(--font-4xl)', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>
                        <span className="gradient-text">{t('fees.title')}</span>
                    </h1>
                    <p style={{ fontSize: 'var(--font-lg)', color: 'var(--text-secondary)' }}>{t('fees.subtitle')}</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                    {[
                        { label: t('fees.commission'), value: '8%', desc: 'Comisión por cada reserva completada a través de la plataforma. Solo se cobra cuando el servicio se realiza.', badge: 'Solo se cobra al completar' },
                        { label: t('fees.subscription'), value: '0€', desc: 'Suscripción gratuita para siempre en el plan básico. Plan Pro con analytics avanzados y posicionamiento: 29€/mes.', badge: 'Plan básico gratis' },
                        { label: t('fees.paymentFee'), value: '1.4% + 0.25€', desc: 'Comisión de procesamiento de Stripe. Es la tarifa estándar del procesador de pagos, no añadimos ningún margen.', badge: 'Passthrough, sin margen' },
                    ].map((fee, i) => (
                        <div key={i} className="card card-glow" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ fontSize: 'var(--font-lg)', fontWeight: 700, marginBottom: 4 }}>{fee.label}</h3>
                                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', lineHeight: 1.6 }}>{fee.desc}</p>
                                <span className="badge badge-success" style={{ marginTop: 'var(--space-sm)' }}>
                                    <CheckCircle size={12} /> {fee.badge}
                                </span>
                            </div>
                            <div style={{ fontSize: 'var(--font-3xl)', fontWeight: 800, color: 'var(--brand-primary-light)', flexShrink: 0 }}>
                                {fee.value}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="card" style={{ marginTop: 'var(--space-2xl)', textAlign: 'center', padding: 'var(--space-2xl)', background: 'rgba(0,184,148,0.05)', borderColor: 'rgba(0,184,148,0.2)' }}>
                    <CheckCircle size={40} style={{ color: 'var(--brand-success)', margin: '0 auto var(--space-md)' }} />
                    <h2 style={{ fontSize: 'var(--font-xl)', fontWeight: 700, marginBottom: 'var(--space-sm)' }}>{t('fees.noHiddenFees')}</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', maxWidth: 500, margin: '0 auto' }}>
                        En ServiLocal creemos en la transparencia total. Estas son las únicas tarifas que existen. Sin letra pequeña, sin sorpresas.
                    </p>
                </div>
            </div>
        </div>
    );
}
