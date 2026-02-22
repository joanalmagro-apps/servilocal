import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { Mail, Lock, User, Zap, Shield, CreditCard, CheckCircle } from 'lucide-react';
import type { UserRole } from '@/types';

export default function RegisterPage() {
    const { t } = useTranslation();
    const { register, loginWithGoogle, error, clearError } = useAuth();
    const navigate = useNavigate();
    const [role, setRole] = useState<UserRole>('customer');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        clearError();
        try {
            await register(email, password, role, name);
            navigate(role === 'provider' ? '/provider/onboard' : '/');
        } catch {
            // error is set in AuthContext
        } finally {
            setLoading(false);
        }
    };

    const handleGoogle = async () => {
        setLoading(true);
        clearError();
        try {
            await loginWithGoogle();
            navigate('/');
        } catch {
            // error handled in context
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-split">
            {/* Left — Gradient Showcase */}
            <div className="login-left">
                <div className="login-left-content">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 'var(--space-2xl)' }}>
                        <Zap size={24} />
                        <span style={{ fontSize: 'var(--font-xl)', fontWeight: 800 }}>ServiLocal</span>
                    </div>

                    <h2 style={{ fontSize: 'var(--font-4xl)', fontWeight: 800, lineHeight: 1.1, marginBottom: 'var(--space-md)' }}>
                        Únete a la comunidad de servicios locales.
                    </h2>
                    <p style={{ fontSize: 'var(--font-md)', opacity: 0.85, lineHeight: 1.6, marginBottom: 'var(--space-2xl)' }}>
                        Regístrate gratis y conecta con miles de profesionales verificados en tu zona.
                    </p>

                    {/* Benefits */}
                    <div className="register-benefits">
                        <div className="register-benefit">
                            <CheckCircle size={18} />
                            <span>Profesionales verificados con seguro</span>
                        </div>
                        <div className="register-benefit">
                            <CreditCard size={18} />
                            <span>Pagos seguros con Stripe</span>
                        </div>
                        <div className="register-benefit">
                            <Shield size={18} />
                            <span>Garantía de satisfacción o reembolso</span>
                        </div>
                    </div>
                </div>
                {/* Floating orbs */}
                <div className="login-orb login-orb-1" />
                <div className="login-orb login-orb-2" />
            </div>

            {/* Right — Register Form */}
            <div className="login-right">
                <div className="login-form-container animate-fade-in-up">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
                        <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xs)' }}>Crear cuenta</h1>
                        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)' }}>Comienza a usar ServiLocal en segundos</p>
                    </div>

                    {error && (
                        <div style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-md)', padding: 'var(--space-sm) var(--space-md)', marginBottom: 'var(--space-md)', color: '#ef4444', fontSize: 'var(--font-sm)' }}>
                            {error}
                        </div>
                    )}

                    {/* Role tabs */}
                    <div className="register-tabs">
                        <button className={`register-tab ${role === 'customer' ? 'active' : ''}`} onClick={() => setRole('customer')}>
                            {t('auth.asCustomer')}
                        </button>
                        <button className={`register-tab ${role === 'provider' ? 'active' : ''}`} onClick={() => setRole('provider')}>
                            {t('auth.asProvider')}
                        </button>
                    </div>

                    {/* Google Sign-In */}
                    <button onClick={handleGoogle} disabled={loading} className="btn btn-lg" style={{ width: '100%', marginBottom: 'var(--space-lg)', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-sm)' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                        Registrarse con Google
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                        <div style={{ flex: 1, height: 1, background: 'var(--border-color)' }} />
                        <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-xs)', textTransform: 'uppercase' }}>{t('auth.orContinueWith')}</span>
                        <div style={{ flex: 1, height: 1, background: 'var(--border-color)' }} />
                    </div>

                    <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                        <div className="input-group">
                            <label>{t('booking.name')}</label>
                            <div style={{ position: 'relative' }}>
                                <User size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
                                <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Tu nombre completo" style={{ paddingLeft: 38 }} required />
                            </div>
                        </div>
                        <div className="input-group">
                            <label>{t('auth.email')}</label>
                            <div style={{ position: 'relative' }}>
                                <Mail size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
                                <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="email@ejemplo.com" style={{ paddingLeft: 38 }} required />
                            </div>
                        </div>
                        <div className="input-group">
                            <label>{t('auth.password')}</label>
                            <div style={{ position: 'relative' }}>
                                <Lock size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
                                <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Mínimo 6 caracteres" style={{ paddingLeft: 38 }} required minLength={6} />
                            </div>
                        </div>
                        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
                            {t('auth.termsAgree')} <a href="#">{t('auth.terms')}</a> y <a href="#">{t('auth.privacy')}</a>
                        </p>
                        <button className="btn btn-primary btn-lg" type="submit" disabled={loading} style={{ width: '100%' }}>
                            {loading ? t('common.loading') : t('auth.register')}
                        </button>
                    </form>
                    <div style={{ textAlign: 'center', marginTop: 'var(--space-lg)' }}>
                        <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)' }}>{t('auth.alreadyHaveAccount')} </span>
                        <button onClick={() => navigate('/login')} style={{ background: 'none', border: 'none', color: 'var(--brand-primary-light)', fontWeight: 600, cursor: 'pointer', fontSize: 'var(--font-sm)' }}>
                            {t('auth.login')}
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
        /* Reuses login-split, login-left, login-right, login-orb from LoginPage */
        .register-tabs {
          display: flex; gap: 4px; margin-bottom: var(--space-lg);
          background: var(--bg-tertiary); border-radius: var(--radius-md); padding: 4px;
        }
        .register-tab {
          flex: 1; padding: 8px 16px; border: none; border-radius: var(--radius-md);
          background: transparent; color: var(--text-tertiary);
          font-size: var(--font-sm); font-weight: 600; cursor: pointer;
          transition: all var(--duration-fast) var(--ease-out);
        }
        .register-tab.active {
          background: var(--bg-card); color: var(--text-primary);
          box-shadow: 0 1px 3px rgba(0,0,0,0.2);
        }
        .register-benefits {
          display: flex; flex-direction: column; gap: var(--space-md);
        }
        .register-benefit {
          display: flex; align-items: center; gap: var(--space-sm);
          font-size: var(--font-sm); opacity: 0.9;
        }
      `}</style>
        </div>
    );
}
