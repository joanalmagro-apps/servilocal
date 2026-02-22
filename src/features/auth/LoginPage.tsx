import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { Mail, Lock, Eye, EyeOff, Star, Zap, CheckCircle, Users } from 'lucide-react';

export default function LoginPage() {
    const { t } = useTranslation();
    const { login, loginWithGoogle, error, clearError } = useAuth();
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        clearError();
        try {
            await login(email, password);
            navigate('/');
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
            // error is set in AuthContext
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
                        Encuentra los mejores profesionales locales.
                    </h2>
                    <p style={{ fontSize: 'var(--font-md)', opacity: 0.85, lineHeight: 1.6, marginBottom: 'var(--space-2xl)' }}>
                        La red más grande de servicios verificados en España, ahora al alcance de tu mano.
                    </p>

                    {/* Stats */}
                    <div className="login-stats">
                        <div className="login-stat">
                            <Users size={20} />
                            <div>
                                <strong>10,000+</strong>
                                <span>Profesionales verificados</span>
                            </div>
                        </div>
                        <div className="login-stat">
                            <Star size={20} style={{ fill: 'currentColor' }} />
                            <div>
                                <strong>4.9★</strong>
                                <span>Valoración media</span>
                            </div>
                        </div>
                    </div>

                    {/* Testimonials */}
                    <div className="login-testimonials">
                        <div className="login-testimonial">
                            <p>"Excelente servicio. Encontré un electricista en menos de 10 minutos."</p>
                            <span>— Elena R., Madrid</span>
                        </div>
                        <div className="login-testimonial">
                            <p>"La plataforma es muy intuitiva y los profesionales son de primer nivel."</p>
                            <span>— Carlos M., Barcelona</span>
                        </div>
                    </div>
                </div>
                {/* Floating orbs */}
                <div className="login-orb login-orb-1" />
                <div className="login-orb login-orb-2" />
            </div>

            {/* Right — Login Form */}
            <div className="login-right">
                <div className="login-form-container animate-fade-in-up">
                    <div style={{ textAlign: 'center', marginBottom: 'var(--space-xl)' }}>
                        <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xs)' }}>Bienvenido de nuevo</h1>
                        <p style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)' }}>Introduce tus datos para acceder a tu panel.</p>
                    </div>

                    {error && (
                        <div style={{ background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 'var(--radius-md)', padding: 'var(--space-sm) var(--space-md)', marginBottom: 'var(--space-md)', color: '#ef4444', fontSize: 'var(--font-sm)' }}>
                            {error}
                        </div>
                    )}

                    {/* Google Sign-In */}
                    <button onClick={handleGoogle} disabled={loading} className="btn btn-lg" style={{ width: '100%', marginBottom: 'var(--space-lg)', background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-sm)' }}>
                        <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                        {t('auth.google')}
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)' }}>
                        <div style={{ flex: 1, height: 1, background: 'var(--border-color)' }} />
                        <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-xs)', textTransform: 'uppercase' }}>{t('auth.orContinueWith')}</span>
                        <div style={{ flex: 1, height: 1, background: 'var(--border-color)' }} />
                    </div>

                    <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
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
                                <input className="input" type={showPw ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" style={{ paddingLeft: 38, paddingRight: 38 }} required />
                                <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', padding: 4 }}>
                                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>
                        <button type="button" style={{ background: 'none', border: 'none', color: 'var(--brand-primary-light)', fontSize: 'var(--font-sm)', cursor: 'pointer', textAlign: 'right' }}>
                            {t('auth.forgotPassword')}
                        </button>
                        <button className="btn btn-primary btn-lg" type="submit" disabled={loading} style={{ width: '100%' }}>
                            {loading ? t('common.loading') : t('auth.login')}
                        </button>
                    </form>

                    <div style={{ textAlign: 'center', marginTop: 'var(--space-lg)' }}>
                        <span style={{ color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)' }}>{t('auth.dontHaveAccount')} </span>
                        <button onClick={() => navigate('/register')} style={{ background: 'none', border: 'none', color: 'var(--brand-primary-light)', fontWeight: 600, cursor: 'pointer', fontSize: 'var(--font-sm)' }}>
                            {t('auth.register')}
                        </button>
                    </div>
                </div>
            </div>

            <style>{`
        .login-split {
          display: flex; min-height: 100vh; margin-top: calc(-1 * var(--header-height));
        }
        .login-left {
          flex: 1; position: relative; overflow: hidden;
          background: linear-gradient(135deg, #4A3DB5 0%, #6C5CE7 30%, #00CEC9 100%);
          display: flex; align-items: center; justify-content: center; padding: var(--space-3xl);
          color: #fff;
        }
        .login-left-content { position: relative; z-index: 1; max-width: 480px; }
        .login-orb {
          position: absolute; border-radius: 50%; filter: blur(80px); opacity: 0.4; pointer-events: none;
          animation: floatOrb 12s ease-in-out infinite;
        }
        .login-orb-1 { width: 300px; height: 300px; top: 10%; left: 10%; background: rgba(255,255,255,0.2); }
        .login-orb-2 { width: 200px; height: 200px; bottom: 20%; right: 10%; background: rgba(0,206,201,0.3); animation-delay: -6s; }
        .login-right {
          flex: 1; display: flex; align-items: center; justify-content: center;
          background: var(--bg-primary); padding: var(--space-2xl);
        }
        .login-form-container { width: 100%; max-width: 420px; }
        .login-stats {
          display: flex; gap: var(--space-xl); margin-bottom: var(--space-2xl);
        }
        .login-stat {
          display: flex; align-items: center; gap: var(--space-sm);
        }
        .login-stat strong { display: block; font-size: var(--font-xl); font-weight: 800; }
        .login-stat span { font-size: var(--font-xs); opacity: 0.8; }
        .login-testimonials { display: flex; flex-direction: column; gap: var(--space-md); }
        .login-testimonial {
          background: rgba(255,255,255,0.12); backdrop-filter: blur(16px);
          border: 1px solid rgba(255,255,255,0.2); border-radius: var(--radius-lg);
          padding: var(--space-lg);
        }
        .login-testimonial p { font-size: var(--font-sm); font-style: italic; line-height: 1.6; margin-bottom: var(--space-xs); }
        .login-testimonial span { font-size: var(--font-xs); opacity: 0.75; }
        @media (max-width: 768px) {
          .login-split { flex-direction: column; }
          .login-left { min-height: 300px; padding: var(--space-xl); }
          .login-stats { flex-direction: column; gap: var(--space-md); }
          .login-testimonials { display: none; }
        }
      `}</style>
        </div>
    );
}
