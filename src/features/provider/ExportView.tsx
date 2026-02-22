import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Download, FileJson, FileSpreadsheet } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { exportProviderData } from '@/services/api';

export default function ExportView() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [exporting, setExporting] = useState<string | null>(null);

    const doExport = async (format: 'csv' | 'json') => {
        if (!user) return;
        setExporting(format);
        await exportProviderData(user.uid, format);
        setExporting(null);
    };

    const items = [
        { key: 'bookings', label: t('provider.exportData.bookings'), icon: '📅' },
        { key: 'clients', label: t('provider.exportData.clients'), icon: '👥' },
        { key: 'quotes', label: t('provider.exportData.quotes'), icon: '📋' },
        { key: 'reviews', label: t('provider.exportData.reviews'), icon: '⭐' },
    ];

    return (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>{t('provider.exportData.title')}</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-xl)' }}>
                {t('provider.exportData.description')}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {items.map(item => (
                    <div key={item.key} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
                            <span style={{ fontSize: '1.5rem' }}>{item.icon}</span>
                            <span style={{ fontWeight: 600 }}>{item.label}</span>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                            <button className="btn btn-secondary btn-sm" onClick={() => doExport('csv')} disabled={exporting !== null}>
                                <FileSpreadsheet size={14} /> CSV
                            </button>
                            <button className="btn btn-secondary btn-sm" onClick={() => doExport('json')} disabled={exporting !== null}>
                                <FileJson size={14} /> JSON
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="card" style={{ marginTop: 'var(--space-xl)', background: 'rgba(0,184,148,0.05)', borderColor: 'rgba(0,184,148,0.2)', textAlign: 'center', padding: 'var(--space-xl)' }}>
                <Download size={32} style={{ color: 'var(--brand-success)', margin: '0 auto var(--space-md)' }} />
                <p style={{ fontWeight: 600 }}>Tus datos son tuyos</p>
                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>Puedes descargarlos en cualquier momento, sin restricciones.</p>
            </div>
        </div>
    );
}
