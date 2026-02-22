import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { Menu, X, Globe, LogOut, User, LayoutDashboard, Shield, MessageSquare, ShoppingBag } from 'lucide-react';
import ShoppingCart from '@/components/marketplace/ShoppingCart';

export default function AppHeader() {
    const { t, i18n } = useTranslation();
    const { user, logout, switchRole } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();
    const [mobileOpen, setMobileOpen] = useState(false);
    const [profileOpen, setProfileOpen] = useState(false);
    const [cartOpen, setCartOpen] = useState(false);
    const { totalItems } = useCart();

    const toggleLang = () => {
        const newLang = i18n.language === 'es' ? 'en' : 'es';
        i18n.changeLanguage(newLang);
        localStorage.setItem('servilocal-lang', newLang);
    };

    const isActive = (path: string) => location.pathname.startsWith(path);

    return (
        <header className="app-header">
            <div className="header-inner container-wide">
                <Link to="/" className="logo" onClick={() => setMobileOpen(false)}>
                    <span className="logo-icon">⚡</span>
                    <span className="logo-text">Servi<span className="gradient-text">Local</span></span>
                </Link>

                <nav className={`header-nav ${mobileOpen ? 'open' : ''}`}>
                    <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
                        {t('nav.home')}
                    </Link>
                    <Link to="/search" className={`nav-link ${isActive('/search') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
                        {t('nav.search')}
                    </Link>
                    <Link to="/fees" className={`nav-link ${isActive('/fees') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
                        {t('fees.title')}
                    </Link>

                    {user && (
                        <>
                            <Link to="/messages" className={`nav-link ${isActive('/messages') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
                                <MessageSquare size={16} />
                                {t('nav.messages')}
                            </Link>
                            {user.role === 'customer' && (
                                <>
                                    <Link to="/my-bookings" className={`nav-link ${isActive('/my-bookings') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
                                        {t('nav.myBookings')}
                                    </Link>
                                    <Link to="/my-rfqs" className={`nav-link ${isActive('/my-rfqs') ? 'active' : ''}`} onClick={() => setMobileOpen(false)}>
                                        {t('nav.myRFQs')}
                                    </Link>
                                </>
                            )}
                        </>
                    )}

                    <div className="nav-mobile-actions">
                        {!user && (
                            <>
                                <button className="btn btn-ghost" onClick={() => { navigate('/login'); setMobileOpen(false); }}>{t('nav.login')}</button>
                                <button className="btn btn-primary" onClick={() => { navigate('/register'); setMobileOpen(false); }}>{t('nav.register')}</button>
                            </>
                        )}
                    </div>
                </nav>

                <div className="header-actions">
                    <button className="btn btn-ghost btn-icon" onClick={toggleLang} title={t('nav.language')}>
                        <Globe size={18} />
                    </button>

                    {!user ? (
                        <div className="auth-buttons">
                            <button className="btn btn-ghost" onClick={() => navigate('/login')}>{t('nav.login')}</button>
                            <button className="btn btn-primary btn-sm" onClick={() => navigate('/register')}>{t('nav.register')}</button>
                        </div>
                    ) : (
                        <div className="profile-menu-wrapper">
                            <button className="profile-btn" onClick={() => setProfileOpen(!profileOpen)}>
                                <div className="profile-avatar">{user.displayName.charAt(0)}</div>
                                <span className="profile-name">{user.displayName}</span>
                            </button>
                            {profileOpen && (
                                <div className="profile-dropdown">
                                    <div className="profile-dropdown-header">
                                        <div className="profile-avatar-lg">{user.displayName.charAt(0)}</div>
                                        <div>
                                            <div className="profile-dropdown-name">{user.displayName}</div>
                                            <div className="profile-dropdown-email">{user.email}</div>
                                            <div className={`badge badge-${user.role === 'admin' ? 'error' : user.role === 'provider' ? 'info' : 'success'}`} style={{ marginTop: 4 }}>
                                                {user.role}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="profile-dropdown-sep" />
                                    <div className="profile-dropdown-label">Demo: Cambiar rol</div>
                                    <button className="profile-dropdown-item" onClick={() => { switchRole('customer'); setProfileOpen(false); }}>
                                        <User size={16} /> Cliente
                                    </button>
                                    <button className="profile-dropdown-item" onClick={() => { switchRole('provider'); setProfileOpen(false); navigate('/provider'); }}>
                                        <LayoutDashboard size={16} /> Profesional
                                    </button>
                                    <button className="profile-dropdown-item" onClick={() => { switchRole('admin'); setProfileOpen(false); navigate('/admin'); }}>
                                        <Shield size={16} /> Admin
                                    </button>
                                    <div className="profile-dropdown-sep" />
                                    <button className="profile-dropdown-item danger" onClick={() => { logout(); setProfileOpen(false); navigate('/'); }}>
                                        <LogOut size={16} /> {t('nav.logout')}
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    <button
                        className="cart-floating-btn"
                        onClick={() => setCartOpen(true)}
                        title="View Cart"
                    >
                        <ShoppingBag size={18} />
                        {totalItems > 0 && (
                            <span className="cart-count-badge">{totalItems}</span>
                        )}
                    </button>

                    <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}>
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            <ShoppingCart
                isOpen={cartOpen}
                onClose={() => setCartOpen(false)}
                onCheckout={() => {
                    setCartOpen(false);
                    navigate('/checkout');
                }}
            />

            <style>{`
        .app-header {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          height: var(--header-height);
          background: rgba(15, 14, 23, 0.85);
          backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border-color);
        }
        .header-inner {
          display: flex; align-items: center; height: 100%; gap: var(--space-lg);
        }
        .logo {
          display: flex; align-items: center; gap: var(--space-sm);
          font-size: var(--font-xl); font-weight: 800;
          color: var(--text-primary); text-decoration: none; flex-shrink: 0;
        }
        .logo-icon { font-size: 1.5rem; }
        .header-nav {
          display: flex; align-items: center; gap: var(--space-xs); flex: 1;
        }
        .nav-link {
          display: flex; align-items: center; gap: 6px;
          padding: 6px 12px; font-size: var(--font-sm); font-weight: 500;
          color: var(--text-secondary); border-radius: var(--radius-md);
          transition: all var(--duration-fast) var(--ease-out); text-decoration: none;
        }
        .nav-link:hover { color: var(--text-primary); background: var(--bg-glass); }
        .nav-link.active { color: var(--brand-primary-light); background: rgba(108,92,231,0.1); }
        .header-actions {
          display: flex; align-items: center; gap: var(--space-sm); flex-shrink: 0;
        }
        .auth-buttons { display: flex; align-items: center; gap: var(--space-sm); }
        .mobile-toggle { display: none; background: none; border: none; color: var(--text-primary); padding: 8px; }
        .nav-mobile-actions { display: none; }

        /* Profile Dropdown */
        .profile-menu-wrapper { position: relative; }
        .profile-btn {
          display: flex; align-items: center; gap: var(--space-sm);
          background: var(--bg-glass); border: 1px solid var(--border-color);
          border-radius: var(--radius-full); padding: 4px 12px 4px 4px;
          color: var(--text-primary); cursor: pointer;
          transition: border-color var(--duration-fast);
        }
        .profile-btn:hover { border-color: var(--brand-primary); }
        .profile-avatar {
          width: 32px; height: 32px; border-radius: 50%;
          background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary));
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: var(--font-sm); color: #fff;
        }
        .profile-avatar-lg { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(135deg, var(--brand-primary), var(--brand-secondary)); display: flex; align-items: center; justify-content: center; font-weight: 700; color: #fff; flex-shrink: 0; }
        .profile-name { font-size: var(--font-sm); font-weight: 500; }
        .profile-dropdown {
          position: absolute; top: calc(100% + 8px); right: 0; width: 260px;
          background: var(--bg-secondary); border: 1px solid var(--border-color);
          border-radius: var(--radius-lg); padding: var(--space-sm);
          box-shadow: var(--shadow-lg); animation: fadeIn var(--duration-fast) var(--ease-out);
        }
        .profile-dropdown-header { display: flex; gap: var(--space-sm); padding: var(--space-sm); align-items: center; }
        .profile-dropdown-name { font-weight: 600; font-size: var(--font-sm); }
        .profile-dropdown-email { font-size: var(--font-xs); color: var(--text-tertiary); }
        .profile-dropdown-sep { height: 1px; background: var(--border-color); margin: var(--space-xs) 0; }
        .profile-dropdown-label { font-size: var(--font-xs); color: var(--text-tertiary); padding: var(--space-xs) var(--space-sm); font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px; }
        .profile-dropdown-item {
          display: flex; align-items: center; gap: var(--space-sm); width: 100%;
          padding: 8px 12px; background: none; border: none;
          color: var(--text-secondary); font-size: var(--font-sm);
          border-radius: var(--radius-sm); cursor: pointer;
          transition: all var(--duration-fast);
        }
        .profile-dropdown-item:hover { background: var(--bg-glass); color: var(--text-primary); }
        .profile-dropdown-item.danger:hover { color: var(--brand-error); }

        @media (max-width: 768px) {
          .mobile-toggle { display: block; }
          .auth-buttons { display: none; }
          .profile-name { display: none; }
          .header-nav {
            position: fixed; top: var(--header-height); left: 0; right: 0; bottom: 0;
            flex-direction: column; align-items: stretch; gap: 0;
            background: var(--bg-primary); padding: var(--space-md);
            transform: translateX(-100%); transition: transform var(--duration-normal) var(--ease-out);
            overflow-y: auto;
          }
          .header-nav.open { transform: translateX(0); }
          .nav-link { padding: 12px; font-size: var(--font-md); border-radius: var(--radius-md); }
          .nav-mobile-actions { display: flex; flex-direction: column; gap: var(--space-sm); margin-top: var(--space-lg); padding-top: var(--space-lg); border-top: 1px solid var(--border-color); }
        }
      `}</style>
        </header>
    );
}
