import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Star, CheckCircle, MapPin, Phone, Globe, Clock, Calendar, FileText, ShieldCheck, Package } from 'lucide-react';
import { getProviderBySlug, getServicesByProvider, getReviewsByProvider, getCategoryBySlug, getProductsByProvider } from '@/services/api';
import type { Provider, Service, Review, Category, Product } from '@/types';
import ProductGrid from '@/components/marketplace/ProductGrid';

export default function ProviderPage() {
    const { slug } = useParams<{ slug: string }>();
    const { t } = useTranslation();
    const navigate = useNavigate();
    const [provider, setProvider] = useState<Provider | null>(null);
    const [provServices, setProvServices] = useState<Service[]>([]);
    const [provReviews, setProvReviews] = useState<Review[]>([]);
    const [provProducts, setProvProducts] = useState<Product[]>([]);
    const [tab, setTab] = useState<'services' | 'reviews' | 'products'>('services');
    const [cat, setCat] = useState<Category | undefined>();

    useEffect(() => {
        if (!slug) return;
        getProviderBySlug(slug).then(p => {
            setProvider(p || null);
            if (p) {
                getServicesByProvider(p.uid).then(setProvServices);
                getReviewsByProvider(p.uid).then(setProvReviews);
                getProductsByProvider(p.uid).then(setProvProducts);
                getCategoryBySlug(p.category).then(setCat);
            }
        });
    }, [slug]);

    if (!provider) return <div className="page-content container" style={{ textAlign: 'center', padding: '80px 0' }}>{t('common.loading')}</div>;

    return (
        <div className="page-content">
            <div className="container" style={{ maxWidth: 900 }}>
                {/* Cover */}
                <div className="prov-cover animate-fade-in">
                    <div className="prov-cover-bg" />
                    <div className="prov-cover-content">
                        <div className="prov-avatar">{provider.businessName.charAt(0)}</div>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
                                <h1 style={{ fontSize: 'var(--font-3xl)', fontWeight: 800 }}>{provider.businessName}</h1>
                                {provider.verified && <span className="badge badge-success"><CheckCircle size={12} /> {t('provider.verified')}</span>}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', marginTop: 'var(--space-xs)', flexWrap: 'wrap' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <Star size={14} style={{ color: 'var(--brand-warning)', fill: 'var(--brand-warning)' }} />
                                    <strong>{provider.rating}</strong> ({provider.reviewCount} {t('common.reviews')})
                                </span>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={14} /> {provider.location.city}</span>
                                {cat && <span className={`badge badge-type-${cat.type.toLowerCase()}`}>{cat.icon} {cat.name}</span>}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Info cards */}
                <div className="grid-3" style={{ margin: 'var(--space-xl) 0' }}>
                    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', fontSize: 'var(--font-sm)' }}>
                        <Phone size={16} style={{ color: 'var(--brand-primary-light)' }} /> {provider.phone}
                    </div>
                    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', fontSize: 'var(--font-sm)' }}>
                        <MapPin size={16} style={{ color: 'var(--brand-primary-light)' }} /> {provider.location.address}
                    </div>
                    {provider.website && (
                        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', fontSize: 'var(--font-sm)' }}>
                            <Globe size={16} style={{ color: 'var(--brand-primary-light)' }} /> <a href={provider.website} target="_blank" rel="noopener">{provider.website.replace('https://', '')}</a>
                        </div>
                    )}
                </div>

                {/* Description */}
                <div className="card" style={{ marginBottom: 'var(--space-xl)' }}>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7 }}>{provider.description}</p>
                    {provider.verificationBadges.length > 0 && (
                        <div style={{ display: 'flex', gap: 'var(--space-sm)', marginTop: 'var(--space-md)', flexWrap: 'wrap' }}>
                            {provider.verificationBadges.map(b => (
                                <span key={b} className="badge badge-success"><ShieldCheck size={12} /> {b.replace('_', ' ')}</span>
                            ))}
                        </div>
                    )}
                </div>

                {/* Tabs */}
                <div className="tabs" style={{ marginBottom: 'var(--space-xl)' }}>
                    <button className={`tab ${tab === 'services' ? 'active' : ''}`} onClick={() => setTab('services')}>
                        {t('provider.services')} ({provServices.length})
                    </button>
                    <button className={`tab ${tab === 'products' ? 'active' : ''}`} onClick={() => setTab('products')}>
                        {t('provider.products') || 'Products'} ({provProducts.length})
                    </button>
                    <button className={`tab ${tab === 'reviews' ? 'active' : ''}`} onClick={() => setTab('reviews')}>
                        {t('reviews.title')} ({provReviews.length})
                    </button>
                </div>

                {/* Services */}
                {tab === 'services' && (
                    <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                        {provServices.map(s => (
                            <div key={s.id} className="card card-hover" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
                                <div style={{ flex: 1, minWidth: 200 }}>
                                    <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 600, marginBottom: 4 }}>{s.name}</h3>
                                    <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{s.description}</p>
                                    <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-sm)', fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
                                        {s.duration > 0 && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={12} /> {s.duration} {t('common.minutes')}</span>}
                                        {s.depositRequired && <span className="badge badge-warning">Depósito {s.depositPercent}%</span>}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 'var(--space-sm)' }}>
                                    {s.requiresQuote ? (
                                        <>
                                            <span className="badge badge-type-b"><FileText size={12} /> {t('categoryType.B')}</span>
                                            <button className="btn btn-secondary btn-sm" onClick={() => navigate(`/rfq/${provider.category}`)}>
                                                {t('rfq.title')}
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <span style={{ fontSize: 'var(--font-xl)', fontWeight: 800 }}>{s.price}€</span>
                                            <button className="btn btn-primary btn-sm" onClick={() => navigate(`/book/${provider.uid}/${s.id}`)}>
                                                <Calendar size={14} /> {t('booking.bookNow')}
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Products */}
                {tab === 'products' && (
                    <div className="animate-fade-in">
                        <ProductGrid products={provProducts} />
                    </div>
                )}

                {/* Reviews */}
                {tab === 'reviews' && (
                    <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                        {provReviews.map(r => (
                            <div key={r.id} className="card">
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-sm)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--bg-glass)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 'var(--font-sm)' }}>
                                            {r.authorName.charAt(0)}
                                        </div>
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{r.authorName}</div>
                                            <div style={{ display: 'flex', gap: 2 }}>
                                                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} style={{ color: i <= r.rating ? 'var(--brand-warning)' : 'var(--text-tertiary)', fill: i <= r.rating ? 'var(--brand-warning)' : 'none' }} />)}
                                            </div>
                                        </div>
                                    </div>
                                    {r.verified && <span className="badge badge-success" style={{ alignSelf: 'center' }}><CheckCircle size={10} /> {t('reviews.verified')}</span>}
                                </div>
                                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{r.text}</p>
                                {r.response && (
                                    <div style={{ marginTop: 'var(--space-md)', padding: 'var(--space-md)', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--brand-primary)' }}>
                                        <div style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--brand-primary-light)', marginBottom: 4 }}>{t('reviews.providerResponse')}</div>
                                        <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{r.response}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <style>{`
        .prov-cover { position: relative; border-radius: var(--radius-xl); overflow: hidden; padding: var(--space-2xl); margin-top: var(--space-lg); }
        .prov-cover-bg {
          position: absolute; inset: 0; z-index: 0;
          background: linear-gradient(135deg, rgba(108,92,231,0.4) 0%, rgba(0,206,201,0.25) 50%, rgba(108,92,231,0.15) 100%);
        }
        .prov-cover-bg::after {
          content: ''; position: absolute; inset: 0;
          background: radial-gradient(circle at 20% 80%, rgba(108,92,231,0.3) 0%, transparent 50%),
                      radial-gradient(circle at 80% 20%, rgba(0,206,201,0.2) 0%, transparent 40%);
        }
        .prov-cover-content { position: relative; z-index: 1; display: flex; align-items: center; gap: var(--space-xl); }
        .prov-avatar { width: 80px; height: 80px; border-radius: 50%; background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary)); display: flex; align-items: center; justify-content: center; font-size: var(--font-3xl); font-weight: 800; color: #fff; flex-shrink: 0; box-shadow: 0 4px 20px rgba(108,92,231,0.3); }

        .tabs { display: flex; gap: 0; border-bottom: 1px solid var(--border-color); position: relative; }
        .tab { padding: var(--space-md) var(--space-lg); font-weight: 600; font-size: var(--font-sm); color: var(--text-tertiary); background: none; border: none; cursor: pointer; position: relative; transition: color var(--duration-normal) var(--ease-out); }
        .tab::after {
          content: ''; position: absolute; bottom: -1px; left: 0; right: 0; height: 2px;
          background: var(--brand-primary); border-radius: 2px 2px 0 0;
          transform: scaleX(0); transition: transform var(--duration-normal) var(--ease-out);
        }
        .tab:hover { color: var(--text-secondary); }
        .tab.active { color: var(--brand-primary-light); }
        .tab.active::after { transform: scaleX(1); }

        @media (max-width: 768px) {
          .prov-cover-content { flex-direction: column; text-align: center; }
          .grid-3 { grid-template-columns: 1fr; }
        }
      `}</style>
        </div>
    );
}
