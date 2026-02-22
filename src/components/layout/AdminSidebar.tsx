import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LayoutDashboard, Users, ShieldCheck, AlertTriangle, Headphones, Layers } from 'lucide-react';

export default function AdminSidebar() {
    const { t } = useTranslation();
    const location = useLocation();

    const links = [
        { to: '/admin', icon: LayoutDashboard, label: t('admin.dashboard'), exact: true },
        { to: '/admin/users', icon: Users, label: t('admin.users') },
        { to: '/admin/verifications', icon: ShieldCheck, label: t('admin.verifications') },
        { to: '/admin/disputes', icon: AlertTriangle, label: t('admin.disputes') },
        { to: '/admin/tickets', icon: Headphones, label: t('admin.tickets') },
        { to: '/admin/categories', icon: Layers, label: 'Categorías' },
    ];

    return (
        <aside className="sidebar">
            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 600, marginBottom: 'var(--space-md)' }}>
                {t('admin.dashboard')}
            </div>
            <nav className="sidebar-nav">
                {links.map(link => {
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
        .sidebar-link.active { color: var(--brand-primary-light); background: rgba(108,92,231,0.12); font-weight: 600; }
      `}</style>
        </aside>
    );
}
