import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, Scissors, Calendar, FileText, FolderKanban, CreditCard, Star, Settings, Download, ShoppingBag, Package } from 'lucide-react';

export default function ProviderSidebar() {
    const { t } = useTranslation();
    const location = useLocation();

    const links = [
        { to: '/provider', icon: LayoutDashboard, label: t('provider.dashboard'), exact: true },
        { to: '/provider/services', icon: Scissors, label: t('provider.services') },
        { to: '/provider/calendar', icon: Calendar, label: t('provider.calendar') },
        { to: '/provider/catalog', icon: Package, label: t('provider.catalog') || 'Catálogo' },
        { to: '/provider/orders', icon: ShoppingBag, label: t('provider.orders') || 'Pedidos' },
        { to: '/provider/rfqs', icon: FileText, label: t('provider.rfqs') },
        { to: '/provider/projects', icon: FolderKanban, label: t('provider.projects') },
        { to: '/provider/payments', icon: CreditCard, label: t('provider.payments') },
        { to: '/provider/reviews', icon: Star, label: t('provider.reviews') },
        { to: '/provider/settings', icon: Settings, label: t('provider.settings') },
        { to: '/provider/export', icon: Download, label: t('provider.export') },
    ];


    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600, marginBottom: 'var(--space-md)' }}>
                    {t('nav.providerPanel')}
                </div>
            </div>
            <nav className="sidebar-nav">
                {links.map(link => {
                    const isActive = link.exact ? location.pathname === link.to : location.pathname.startsWith(link.to) && location.pathname !== '/provider' || (!link.exact && location.pathname === link.to);
                    const active = link.exact ? location.pathname === link.to : location.pathname === link.to;
                    return (
                        <NavLink key={link.to} to={link.to} className={`sidebar-link ${active ? 'active' : ''}`}>
                            <link.icon size={18} />
                            <span>{link.label}</span>
                        </NavLink>
                    );
                })}
            </nav>
            <style>{`
        .sidebar-nav { display: flex; flex-direction: column; gap: 2px; }
        .sidebar-link {
          display: flex; align-items: center; gap: var(--space-sm);
          padding: 10px 14px; font-size: var(--font-sm); font-weight: 500;
          color: var(--text-secondary); border-radius: var(--radius-md);
          text-decoration: none; transition: all var(--duration-fast) var(--ease-out);
        }
        .sidebar-link:hover { color: var(--text-primary); background: var(--bg-glass); }
        .sidebar-link.active {
          color: var(--brand-primary-light); background: rgba(108,92,231,0.12);
          font-weight: 600;
        }
      `}</style>
        </aside>
    );
}
