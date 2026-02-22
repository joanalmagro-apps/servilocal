import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, MapPin, Star, CheckCircle, X, SlidersHorizontal, ArrowRight } from 'lucide-react';
import { getProviders, getCategories } from '@/services/api';
import type { Provider, Category } from '@/types';

export default function SearchResults() {
    const { t } = useTranslation();
    const [params, setParams] = useSearchParams();
    const [results, setResults] = useState<Provider[]>([]);
    const [cats, setCats] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState(params.get('q') || '');
    const [city, setCity] = useState(params.get('city') || '');
    const [catFilter, setCatFilter] = useState(params.get('category') || '');
    const [verifiedOnly, setVerifiedOnly] = useState(params.get('verified') === 'true');

    useEffect(() => { getCategories().then(setCats); }, []);

    useEffect(() => {
        setLoading(true);
        getProviders({
            search: query || undefined,
            city: city || undefined,
            category: catFilter || undefined,
            verified: verifiedOnly || undefined,
        }).then(r => { setResults(r); }).catch(err => { console.error('Search failed:', err); setResults([]); }).finally(() => setLoading(false));
    }, [query, city, catFilter, verifiedOnly]);

    const doSearch = () => {
        const p = new URLSearchParams();
        if (query) p.set('q', query);
        if (city) p.set('city', city);
        if (catFilter) p.set('category', catFilter);
        if (verifiedOnly) p.set('verified', 'true');
        setParams(p);
    };

    const clearFilters = () => {
        setQuery(''); setCity(''); setCatFilter(''); setVerifiedOnly(false);
        setParams({});
    };

    const activeCategory = cats.find(c => c.slug === catFilter);
    const activeFiltersCount = [catFilter, verifiedOnly].filter(Boolean).length;

    return (
        <div className="page-content">
            <div className="container-wide">
                {/* Search Bar */}
                <div className="search-top-bar">
                    <div className="search-input-wrap">
                        <Search size={18} />
                        <input placeholder={t('home.hero.searchPlaceholder')} value={query} onChange={e => setQuery(e.target.value)} onKeyDown={e => e.key === 'Enter' && doSearch()} />
                    </div>
                    <div className="search-divider" />
                    <div className="search-input-wrap">
                        <MapPin size={18} />
                        <input placeholder={t('home.hero.locationPlaceholder')} value={city} onChange={e => setCity(e.target.value)} onKeyDown={e => e.key === 'Enter' && doSearch()} />
                    </div>
                    <button className="btn btn-primary" onClick={doSearch}>{t('home.hero.cta')}</button>
                </div>

                <div className="search-layout">
                    {/* Sidebar */}
                    <aside className="search-sidebar">
                        <div className="sidebar-section">
                            <h4><SlidersHorizontal size={14} /> Filtros {activeFiltersCount > 0 && <span className="filter-count">{activeFiltersCount}</span>}</h4>
                            {activeFiltersCount > 0 && (
                                <button className="btn-clear-filters" onClick={clearFilters}><X size={12} /> Limpiar</button>
                            )}
                        </div>

                        {/* Category chips */}
                        <div className="sidebar-section">
                            <h5>Categoría</h5>
                            <div className="category-chips">
                                <button className={`chip ${!catFilter ? 'chip-active' : ''}`} onClick={() => setCatFilter('')}>Todas</button>
                                {cats.map(c => (
                                    <button key={c.id} className={`chip ${catFilter === c.slug ? 'chip-active' : ''}`} onClick={() => setCatFilter(c.slug)}>
                                        {c.icon} {c.name}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Verified toggle */}
                        <div className="sidebar-section">
                            <h5>Verificación</h5>
                            <label className="toggle-row">
                                <span><CheckCircle size={14} /> Solo verificados</span>
                                <input type="checkbox" className="toggle-input" checked={verifiedOnly} onChange={e => setVerifiedOnly(e.target.checked)} />
                            </label>
                        </div>
                    </aside>

                    {/* Results grid */}
                    <main className="search-main">
                        <div className="results-header">
                            <span className="results-count">
                                {loading ? t('common.loading') : `${results.length} profesionales encontrados`}
                            </span>
                            {activeCategory && (
                                <span className="active-filter-badge" onClick={() => setCatFilter('')}>
                                    {activeCategory.icon} {activeCategory.name} <X size={12} />
                                </span>
                            )}
                        </div>

                        {results.length > 0 ? (
                            <div className="provider-grid">
                                {results.map(p => (
                                    <Link key={p.uid} to={`/provider/${p.slug}`} className="provider-result-card">
                                        {/* Cover */}
                                        <div className="prc-cover">
                                            <div className="prc-cover-gradient" />
                                            {p.verified && (
                                                <span className="prc-verified-badge"><CheckCircle size={12} /> Verificado</span>
                                            )}
                                        </div>
                                        {/* Avatar */}
                                        <div className="prc-avatar">
                                            {(p.businessName || '?').charAt(0)}
                                        </div>
                                        {/* Content */}
                                        <div className="prc-content">
                                            <h3>{p.businessName || 'Sin nombre'}</h3>
                                            <p className="prc-desc">{p.shortDescription || ''}</p>
                                            <div className="prc-meta">
                                                <span className="prc-rating">
                                                    <Star size={13} style={{ fill: 'var(--brand-warning)', color: 'var(--brand-warning)' }} />
                                                    {p.rating || '0'} <span className="prc-reviews">({p.reviewCount || 0})</span>
                                                </span>
                                                <span className="prc-location">
                                                    <MapPin size={12} /> {p.location?.city || 'España'}
                                                </span>
                                            </div>
                                            <div className="prc-footer">
                                                {p.categoryType && <span className={`badge badge-type-${p.categoryType.toLowerCase()}`}>{t(`categoryType.${p.categoryType}`)}</span>}
                                                <span className="prc-cta">Ver perfil <ArrowRight size={14} /></span>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : !loading && (
                            <div className="empty-state">
                                <Search size={64} />
                                <h3>{t('common.noResults')}</h3>
                                <p style={{ color: 'var(--text-tertiary)' }}>Intenta cambiar los filtros o buscar algo diferente</p>
                            </div>
                        )}
                    </main>
                </div>
            </div>

            <style>{`
        .search-top-bar {
          display: flex; align-items: center; gap: 0; padding: 6px;
          border-radius: var(--radius-xl); margin-bottom: var(--space-xl);
          background: var(--bg-glass); backdrop-filter: blur(20px);
          border: 1px solid var(--border-color);
        }
        .search-input-wrap {
          display: flex; align-items: center; gap: var(--space-sm); flex: 1;
          padding: 8px 16px; color: var(--text-secondary);
        }
        .search-input-wrap input {
          flex: 1; background: none; border: none; outline: none;
          color: var(--text-primary); font-size: var(--font-md);
        }
        .search-input-wrap input::placeholder { color: var(--text-tertiary); }
        .search-divider { width: 1px; height: 32px; background: var(--border-color); flex-shrink: 0; }

        .search-layout {
          display: grid; grid-template-columns: 260px 1fr; gap: var(--space-xl);
        }

        /* --- Sidebar --- */
        .search-sidebar {
          position: sticky; top: calc(var(--header-height) + var(--space-lg));
          align-self: start;
          background: var(--bg-card); backdrop-filter: blur(20px);
          border: 1px solid var(--border-color); border-radius: var(--radius-lg);
          padding: var(--space-lg); display: flex; flex-direction: column; gap: var(--space-lg);
        }
        .sidebar-section { display: flex; flex-direction: column; gap: var(--space-sm); }
        .sidebar-section h4 {
          font-size: var(--font-sm); font-weight: 700; color: var(--text-primary);
          display: flex; align-items: center; gap: var(--space-xs);
        }
        .sidebar-section h5 {
          font-size: var(--font-xs); font-weight: 600; color: var(--text-secondary);
          text-transform: uppercase; letter-spacing: 0.05em;
        }
        .filter-count {
          background: var(--brand-primary); color: #fff; font-size: 10px; font-weight: 700;
          width: 18px; height: 18px; border-radius: 50%;
          display: inline-flex; align-items: center; justify-content: center;
        }
        .btn-clear-filters {
          background: none; border: none; color: var(--text-tertiary); font-size: var(--font-xs);
          cursor: pointer; display: flex; align-items: center; gap: 4px;
          transition: color var(--duration-fast);
        }
        .btn-clear-filters:hover { color: var(--brand-danger); }

        /* Category chips */
        .category-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .chip {
          background: var(--bg-tertiary); border: 1px solid var(--border-color);
          border-radius: var(--radius-full); padding: 4px 12px;
          font-size: var(--font-xs); font-weight: 500; color: var(--text-secondary);
          cursor: pointer; transition: all var(--duration-fast) var(--ease-out);
          white-space: nowrap;
        }
        .chip:hover { border-color: var(--brand-primary); color: var(--text-primary); }
        .chip-active {
          background: var(--brand-primary); border-color: var(--brand-primary);
          color: #fff; font-weight: 600;
        }

        /* Toggle */
        .toggle-row {
          display: flex; align-items: center; justify-content: space-between;
          cursor: pointer; font-size: var(--font-sm); color: var(--text-secondary);
        }
        .toggle-row span { display: flex; align-items: center; gap: var(--space-xs); }
        .toggle-input {
          appearance: none; width: 36px; height: 20px; border-radius: 10px;
          background: var(--bg-tertiary); border: 1px solid var(--border-color);
          position: relative; cursor: pointer; transition: background var(--duration-fast);
        }
        .toggle-input::after {
          content: ''; position: absolute; top: 2px; left: 2px;
          width: 14px; height: 14px; border-radius: 50%; background: var(--text-tertiary);
          transition: all var(--duration-fast);
        }
        .toggle-input:checked { background: var(--brand-primary); border-color: var(--brand-primary); }
        .toggle-input:checked::after { left: 18px; background: #fff; }

        /* --- Results --- */
        .search-main { min-width: 0; }
        .results-header {
          display: flex; align-items: center; justify-content: space-between;
          margin-bottom: var(--space-lg);
        }
        .results-count { font-size: var(--font-sm); font-weight: 600; color: var(--text-secondary); }
        .active-filter-badge {
          display: flex; align-items: center; gap: 4px; padding: 4px 12px;
          background: rgba(108,92,231,0.15); border: 1px solid rgba(108,92,231,0.3);
          border-radius: var(--radius-full); font-size: var(--font-xs); font-weight: 600;
          color: var(--brand-primary-light); cursor: pointer;
          transition: all var(--duration-fast);
        }
        .active-filter-badge:hover { background: rgba(108,92,231,0.25); }

        /* Provider grid */
        .provider-grid {
          display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-lg);
        }
        .provider-result-card {
          background: var(--bg-card); border: 1px solid var(--border-color);
          border-radius: var(--radius-lg); overflow: hidden;
          text-decoration: none; color: inherit;
          transition: all var(--duration-normal) var(--ease-out);
          position: relative;
        }
        .provider-result-card:hover {
          border-color: var(--border-color-hover);
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg), 0 0 40px rgba(108,92,231,0.08);
        }

        /* Cover */
        .prc-cover {
          height: 120px; position: relative;
          background: linear-gradient(135deg, rgba(108,92,231,0.3), rgba(0,206,201,0.2));
        }
        .prc-cover-gradient {
          position: absolute; inset: 0;
          background: linear-gradient(180deg, transparent 40%, var(--bg-card) 100%);
        }
        .prc-verified-badge {
          position: absolute; top: 8px; right: 8px;
          background: rgba(0,0,0,0.6); backdrop-filter: blur(8px);
          border: 1px solid rgba(16,185,129,0.3);
          color: var(--brand-success); font-size: 10px; font-weight: 600;
          padding: 3px 8px; border-radius: var(--radius-full);
          display: flex; align-items: center; gap: 4px;
        }

        /* Avatar */
        .prc-avatar {
          width: 52px; height: 52px; border-radius: var(--radius-lg);
          background: linear-gradient(135deg, var(--brand-primary), var(--brand-primary-dark));
          display: flex; align-items: center; justify-content: center;
          font-size: 1.2rem; font-weight: 800; color: #fff;
          margin: -26px auto 0; position: relative; z-index: 1;
          border: 3px solid var(--bg-card);
          box-shadow: 0 4px 12px rgba(108,92,231,0.3);
        }

        /* Content */
        .prc-content {
          padding: var(--space-md) var(--space-lg) var(--space-lg);
          text-align: center;
        }
        .prc-content h3 { font-size: var(--font-md); font-weight: 700; margin-bottom: 4px; }
        .prc-desc {
          font-size: var(--font-xs); color: var(--text-tertiary); line-height: 1.5;
          display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
          overflow: hidden; margin-bottom: var(--space-sm); min-height: 2.5em;
        }
        .prc-meta {
          display: flex; align-items: center; justify-content: center; gap: var(--space-md);
          font-size: var(--font-xs); margin-bottom: var(--space-md);
        }
        .prc-rating { display: flex; align-items: center; gap: 3px; font-weight: 700; color: var(--text-primary); }
        .prc-reviews { font-weight: 400; color: var(--text-tertiary); }
        .prc-location { display: flex; align-items: center; gap: 3px; color: var(--text-tertiary); }
        .prc-footer {
          display: flex; align-items: center; justify-content: space-between;
          padding-top: var(--space-sm); border-top: 1px solid var(--border-color);
        }
        .prc-cta {
          display: flex; align-items: center; gap: 4px;
          font-size: var(--font-xs); font-weight: 600; color: var(--brand-primary-light);
          transition: gap var(--duration-fast);
        }
        .provider-result-card:hover .prc-cta { gap: 8px; }

        @media (max-width: 1024px) {
          .provider-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .search-layout { grid-template-columns: 1fr; }
          .search-sidebar { position: static; }
          .provider-grid { grid-template-columns: 1fr; }
          .search-top-bar { flex-direction: column; }
          .search-divider { width: 100%; height: 1px; }
        }
      `}</style>
        </div>
    );
}
