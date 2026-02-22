import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, MapPin, CheckCircle, Shield, CreditCard, Headphones, Star, ArrowRight, Lock, RotateCcw, Sparkles } from 'lucide-react';
import { getCategories, getProviders } from '@/services/api';
import type { Category, Provider } from '@/types';

export default function HomePage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [cats, setCats] = useState<Category[]>([]);
    const [featured, setFeatured] = useState<Provider[]>([]);
    const [query, setQuery] = useState('');
    const [location, setLocation] = useState('');

    useEffect(() => {
        getCategories().then(setCats);
        getProviders().then(all => setFeatured(all.filter(p => p.verified).slice(0, 4)));
    }, []);

    // Scroll-reveal observer
    const pageRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),
            { threshold: 0.1 }
        );
        pageRef.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, [cats, featured]);

    const handleSearch = () => {
        const params = new URLSearchParams();
        if (query) params.set('q', query);
        if (location) params.set('city', location);
        navigate(`/search?${params.toString()}`);
    };

    return (
        <div className="home-page" ref={pageRef}>
            {/* Hero */}
            <section className="hero">
                <div className="container">
                    <div className="hero-content animate-fade-in-up">
                        <h1 className="hero-title">{t('home.hero.title')}</h1>
                        <p className="hero-subtitle">{t('home.hero.subtitle')}</p>
                        <div className="hero-search glass">
                            <div className="hero-search-field">
                                <Search size={20} />
                                <input
                                    type="text"
                                    placeholder={t('home.hero.searchPlaceholder')}
                                    value={query}
                                    onChange={e => setQuery(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && handleSearch()}
                                />
                            </div>
                            <div className="hero-search-divider" />
                            <div className="hero-search-field">
                                <MapPin size={20} />
                                <input
                                    type="text"
                                    placeholder={t('home.hero.locationPlaceholder')}
                                    value={location}
                                    onChange={e => setLocation(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && handleSearch()}
                                />
                            </div>
                            <button className="btn btn-primary btn-lg" onClick={handleSearch}>
                                {t('home.hero.cta')}
                            </button>
                        </div>
                    </div>
                </div>
                <div className="hero-bg" />
                {/* Floating Orbs */}
                <div className="hero-orb hero-orb-1" />
                <div className="hero-orb hero-orb-2" />
                <div className="hero-orb hero-orb-3" />
            </section>

            {/* Trust Banner */}
            <section className="trust-banner">
                <div className="container">
                    <div className="trust-items">
                        <div className="trust-item">
                            <CheckCircle size={22} />
                            <span>{t('home.trustBanner.verified')}</span>
                        </div>
                        <div className="trust-item">
                            <CreditCard size={22} />
                            <span>{t('home.trustBanner.secure')}</span>
                        </div>
                        <div className="trust-item">
                            <Headphones size={22} />
                            <span>{t('home.trustBanner.support')}</span>
                        </div>
                        <div className="trust-item">
                            <Shield size={22} />
                            <span>{t('home.trustBanner.transparent')}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="section reveal">
                <div className="container">
                    <div className="section-header">
                        <h2>{t('home.categories')}</h2>
                        <Link to="/search" className="section-link">{t('common.viewAll')} <ArrowRight size={16} /></Link>
                    </div>
                    <div className="categories-grid stagger-children">
                        {cats.map(cat => (
                            <Link key={cat.id} to={`/search?category=${cat.slug}`} className="category-card card card-hover card-glow">
                                <span className="category-icon">{cat.icon}</span>
                                <span className="category-name">{cat.name}</span>
                                <span className={`badge badge-type-${cat.type.toLowerCase()}`}>
                                    {t(`categoryType.${cat.type}`)}
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Providers */}
            <section className="section reveal">
                <div className="container">
                    <div className="section-header">
                        <h2>{t('home.featured')}</h2>
                        <Link to="/search?verified=true" className="section-link">{t('common.viewAll')} <ArrowRight size={16} /></Link>
                    </div>
                    <div className="grid-4 stagger-children">
                        {featured.map(p => (
                            <Link key={p.uid} to={`/provider/${p.slug}`} className="provider-card card card-hover" style={{ textDecoration: 'none' }}>
                                <div className="provider-card-cover" style={{ background: `linear-gradient(135deg, rgba(108,92,231,0.3), rgba(0,206,201,0.2))` }}>
                                    <div className="provider-card-avatar">{p.businessName.charAt(0)}</div>
                                </div>
                                <div className="provider-card-body">
                                    <div className="provider-card-header">
                                        <h3>{p.businessName}</h3>
                                        {p.verified && <CheckCircle size={16} style={{ color: 'var(--brand-success)' }} />}
                                    </div>
                                    <p className="provider-card-desc">{p.shortDescription}</p>
                                    <div className="provider-card-meta">
                                        <div className="provider-card-rating">
                                            <Star size={14} style={{ color: 'var(--brand-warning)', fill: 'var(--brand-warning)' }} />
                                            <span>{p.rating}</span>
                                            <span className="text-tertiary">({p.reviewCount})</span>
                                        </div>
                                        <span className="provider-card-city">{p.location.city}</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it Works */}
            <section className="section how-it-works">
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: 'var(--space-2xl)' }}>{t('home.howItWorks')}</h2>
                    <div className="grid-3 stagger-children">
                        {[
                            { num: '1', text: t('home.step1'), icon: '🔍', color: 'var(--brand-primary)' },
                            { num: '2', text: t('home.step2'), icon: '📅', color: 'var(--brand-secondary)' },
                            { num: '3', text: t('home.step3'), icon: '✅', color: 'var(--brand-success)' },
                        ].map(s => (
                            <div key={s.num} className="how-step card" style={{ textAlign: 'center', padding: 'var(--space-xl)' }}>
                                <div className="how-step-icon" style={{ background: `${s.color}20`, color: s.color }}>{s.icon}</div>
                                <div className="how-step-num" style={{ color: s.color }}>Paso {s.num}</div>
                                <p className="how-step-text">{s.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why ServiLocal — Trust Pillars */}
            <section className="section trust-pillars-section">
                <div className="container">
                    <h2 style={{ textAlign: 'center', marginBottom: 'var(--space-sm)' }}>¿Por qué ServiLocal?</h2>
                    <p className="trust-pillars-subtitle">Miles de profesionales verificados a tu alcance</p>
                    <div className="grid-3 stagger-children">
                        <div className="trust-pillar card card-hover">
                            <div className="trust-pillar-icon" style={{ background: 'rgba(0,184,148,0.15)', color: 'var(--brand-success)' }}>
                                <CheckCircle size={28} />
                            </div>
                            <h3>Profesionales Verificados</h3>
                            <p>Cada profesional pasa por un proceso de verificación de identidad, licencias y reseñas reales de clientes.</p>
                        </div>
                        <div className="trust-pillar card card-hover">
                            <div className="trust-pillar-icon" style={{ background: 'rgba(108,92,231,0.15)', color: 'var(--brand-primary)' }}>
                                <Lock size={28} />
                            </div>
                            <h3>Pagos Seguros con Stripe</h3>
                            <p>Protección total en cada transacción. Tu dinero solo se libera cuando el servicio se completa correctamente.</p>
                        </div>
                        <div className="trust-pillar card card-hover">
                            <div className="trust-pillar-icon" style={{ background: 'rgba(0,206,201,0.15)', color: 'var(--brand-secondary)' }}>
                                <RotateCcw size={28} />
                            </div>
                            <h3>Garantía de Satisfacción</h3>
                            <p>14 días de garantía en todos los servicios. Si no estás satisfecho, te devolvemos el dinero sin preguntas.</p>
                        </div>
                    </div>
                </div>
            </section>

            <style>{`
        .hero {
          position: relative; padding: calc(var(--header-height) + 80px) 0 100px;
          overflow: hidden;
        }
        .hero-bg {
          position: absolute; inset: 0; z-index: -1;
          background: radial-gradient(ellipse 80% 60% at 50% 0%, rgba(108,92,231,0.2) 0%, transparent 60%),
                      radial-gradient(ellipse 60% 40% at 80% 100%, rgba(0,206,201,0.1) 0%, transparent 50%);
        }
        .hero-orb {
          position: absolute; border-radius: 50%; z-index: -1;
          filter: blur(80px); opacity: 0.5; pointer-events: none;
          animation: floatOrb 12s ease-in-out infinite;
        }
        .hero-orb-1 {
          width: 300px; height: 300px; top: 10%; left: 10%;
          background: radial-gradient(circle, rgba(108,92,231,0.5), transparent);
          animation-delay: 0s;
        }
        .hero-orb-2 {
          width: 250px; height: 250px; bottom: 20%; right: 15%;
          background: radial-gradient(circle, rgba(0,206,201,0.4), transparent);
          animation-delay: -4s;
        }
        .hero-orb-3 {
          width: 200px; height: 200px; top: 50%; left: 60%;
          background: radial-gradient(circle, rgba(253,121,168,0.3), transparent);
          animation-delay: -8s;
        }
        .hero-content { text-align: center; max-width: 720px; margin: 0 auto; }
        .hero-title {
          font-size: var(--font-5xl); font-weight: 800; line-height: 1.1;
          margin-bottom: var(--space-md);
          background: linear-gradient(135deg, var(--text-primary) 0%, var(--brand-primary-light) 50%, var(--brand-secondary) 100%);
          -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent;
        }
        .hero-subtitle {
          font-size: var(--font-lg); color: var(--text-secondary); margin-bottom: var(--space-xl);
          line-height: 1.6;
        }
        .hero-search {
          display: flex; align-items: center; gap: 0; padding: 6px; border-radius: var(--radius-xl);
        }
        .hero-search-field {
          display: flex; align-items: center; gap: var(--space-sm); flex: 1;
          padding: 10px 16px; color: var(--text-secondary);
        }
        .hero-search-field input {
          flex: 1; background: none; border: none; outline: none;
          color: var(--text-primary); font-size: var(--font-md);
        }
        .hero-search-field input::placeholder { color: var(--text-tertiary); }
        .hero-search-divider { width: 1px; height: 32px; background: var(--border-color); flex-shrink: 0; }

        .trust-banner { padding: var(--space-xl) 0; background: var(--bg-glass); border-bottom: 1px solid var(--border-color); }
        .trust-items { display: flex; justify-content: center; gap: var(--space-2xl); flex-wrap: wrap; }
        .trust-item { display: flex; align-items: center; gap: var(--space-sm); font-size: var(--font-sm); font-weight: 600; color: var(--text-secondary); }
        .trust-item svg { color: var(--brand-success); }

        .section { padding: var(--space-3xl) 0; }
        .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--space-xl); }
        .section-header h2 { font-size: var(--font-2xl); font-weight: 700; }
        .section-link { display: flex; align-items: center; gap: 4px; font-size: var(--font-sm); color: var(--brand-primary-light); font-weight: 500; }

        .categories-grid {
          display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: var(--space-md);
        }
        @media (max-width: 480px) {
          .categories-grid { grid-template-columns: repeat(2, 1fr); gap: var(--space-sm); }
          .category-card { padding: var(--space-md); }
        }
        .category-card {
          display: flex; flex-direction: column; align-items: center; gap: var(--space-sm);
          padding: var(--space-lg); text-decoration: none; text-align: center;
        }
        .category-icon { font-size: 2rem; }
        .category-name { font-size: var(--font-sm); font-weight: 600; color: var(--text-primary); }

        .provider-card { padding: 0; overflow: hidden; }
        .provider-card-cover {
          height: 80px; display: flex; align-items: flex-end; justify-content: center;
          padding-bottom: 0; position: relative;
        }
        .provider-card-avatar {
          width: 56px; height: 56px; border-radius: 50%;
          background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary));
          display: flex; align-items: center; justify-content: center;
          font-size: var(--font-xl); font-weight: 800; color: #fff;
          border: 3px solid var(--bg-card);
          position: absolute; bottom: -28px;
        }
        .provider-card-body { padding: 36px var(--space-lg) var(--space-lg); }
        .provider-card-header { display: flex; align-items: center; gap: var(--space-xs); margin-bottom: 4px; }
        .provider-card-header h3 { font-size: var(--font-md); font-weight: 700; color: var(--text-primary); }
        .provider-card-desc { font-size: var(--font-xs); color: var(--text-tertiary); margin-bottom: var(--space-sm); }
        .provider-card-meta { display: flex; justify-content: space-between; align-items: center; font-size: var(--font-xs); }
        .provider-card-rating { display: flex; align-items: center; gap: 4px; font-weight: 600; color: var(--text-primary); }
        .provider-card-city { color: var(--text-tertiary); }
        .text-tertiary { color: var(--text-tertiary); font-weight: 400; }

        .how-step-icon {
          width: 64px; height: 64px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem; margin: 0 auto var(--space-md);
        }
        .how-step-num { font-size: var(--font-sm); font-weight: 700; margin-bottom: var(--space-xs); }
        .how-step-text { color: var(--text-secondary); font-size: var(--font-sm); }

        /* Trust Pillars */
        .trust-pillars-section { background: var(--bg-glass); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); }
        .trust-pillars-subtitle { text-align: center; color: var(--text-tertiary); font-size: var(--font-md); margin-bottom: var(--space-xl); }
        .trust-pillar { text-align: center; padding: var(--space-xl); }
        .trust-pillar-icon {
          width: 64px; height: 64px; border-radius: var(--radius-lg);
          display: flex; align-items: center; justify-content: center;
          margin: 0 auto var(--space-md);
        }
        .trust-pillar h3 { font-size: var(--font-lg); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-sm); }
        .trust-pillar p { font-size: var(--font-sm); color: var(--text-secondary); line-height: 1.7; }

        @media (max-width: 768px) {
          .hero { padding: calc(var(--header-height) + 40px) 0 60px; }
          .hero-search { flex-direction: column; }
          .hero-search-divider { width: 100%; height: 1px; }
          .hero-search .btn { width: 100%; }
        }
      `}</style>
        </div>
    );
}
