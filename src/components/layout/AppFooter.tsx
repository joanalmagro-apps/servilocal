import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';

export default function AppFooter() {
    const { t } = useTranslation();

    return (
        <footer className="app-footer">
            <div className="container-wide">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="logo" style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                            <span>⚡</span> Servi<span className="gradient-text">Local</span>
                        </div>
                        <p className="footer-desc">{t('home.hero.subtitle')}</p>
                        <div className="footer-social">
                            <a href="#" aria-label="Instagram"><Instagram size={16} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={16} /></a>
                            <a href="#" aria-label="LinkedIn"><Linkedin size={16} /></a>
                            <a href="#" aria-label="YouTube"><Youtube size={16} /></a>
                        </div>
                    </div>
                    <div className="footer-col">
                        <h4>{t('footer.about')}</h4>
                        <Link to="/fees">{t('fees.title')}</Link>
                        <Link to="/search">{t('nav.search')}</Link>
                        <a href="#">{t('footer.blog')}</a>
                        <a href="#">{t('footer.careers')}</a>
                    </div>
                    <div className="footer-col">
                        <h4>{t('footer.forProfessionals')}</h4>
                        <Link to="/register">{t('auth.asProvider')}</Link>
                        <Link to="/provider/catalog">Catálogo</Link>
                        <a href="#">{t('footer.help')}</a>
                        <a href="#">{t('footer.contact')}</a>
                    </div>
                    <div className="footer-col">
                        <h4>Newsletter</h4>
                        <p style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', lineHeight: 1.6 }}>
                            Recibe ofertas exclusivas y novedades.
                        </p>
                        <div className="footer-newsletter">
                            <input type="email" placeholder="tu@email.com" />
                            <button className="btn btn-primary btn-sm">→</button>
                        </div>
                        <div style={{ marginTop: 'var(--space-lg)' }}>
                            <h4>{t('footer.legal')}</h4>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-xs)' }}>
                                <a href="#" style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{t('legal.termsOfService')}</a>
                                <a href="#" style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{t('legal.privacyPolicy')}</a>
                                <a href="#" style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{t('legal.cookies')}</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <span>{t('footer.copyright')}</span>
                    <span className="footer-made">Hecho con 💜 en España</span>
                </div>
            </div>

            <style>{`
        .app-footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          padding: var(--space-3xl) 0 var(--space-xl);
          margin-top: auto;
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1fr;
          gap: var(--space-2xl);
          margin-bottom: var(--space-2xl);
        }
        .footer-brand .logo { display: flex; align-items: center; gap: var(--space-sm); color: var(--text-primary); margin-bottom: var(--space-md); }
        .footer-desc { color: var(--text-tertiary); font-size: var(--font-sm); line-height: 1.6; margin-bottom: var(--space-lg); }
        .footer-social { display: flex; gap: var(--space-sm); }
        .footer-social a {
          width: 36px; height: 36px; border-radius: var(--radius-md);
          background: var(--bg-glass); border: 1px solid var(--border-color);
          display: flex; align-items: center; justify-content: center;
          color: var(--text-secondary); transition: all var(--duration-normal) var(--ease-out);
        }
        .footer-social a:hover {
          background: var(--brand-primary); border-color: var(--brand-primary);
          color: #fff; transform: translateY(-2px);
        }
        .footer-col { display: flex; flex-direction: column; gap: var(--space-sm); }
        .footer-col h4 { font-size: var(--font-sm); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-xs); text-transform: uppercase; letter-spacing: 0.5px; }
        .footer-col a { font-size: var(--font-sm); color: var(--text-tertiary); text-decoration: none; transition: color var(--duration-fast); }
        .footer-col a:hover { color: var(--brand-primary-light); }
        .footer-newsletter { display: flex; gap: var(--space-sm); }
        .footer-newsletter input {
          flex: 1; padding: 8px 14px; background: var(--bg-input);
          border: 1px solid var(--border-color); border-radius: var(--radius-md);
          color: var(--text-primary); font-size: var(--font-sm); outline: none;
        }
        .footer-newsletter input:focus { border-color: var(--brand-primary); }
        .footer-bottom {
          display: flex; justify-content: space-between; align-items: center;
          padding-top: var(--space-lg); border-top: 1px solid var(--border-color);
          font-size: var(--font-xs); color: var(--text-tertiary);
        }
        .footer-made { opacity: 0.7; }
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr; gap: var(--space-xl); }
          .footer-brand { grid-column: 1 / -1; }
          .footer-bottom { flex-direction: column; gap: var(--space-sm); text-align: center; }
        }
      `}</style>
        </footer>
    );
}
