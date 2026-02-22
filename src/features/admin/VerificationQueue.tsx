import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ShieldCheck, FileCheck, Eye, CheckCircle, XCircle } from 'lucide-react';
import { getPendingVerifications, getProviderById } from '@/services/api';
import type { Verification } from '@/types';

export default function VerificationQueue() {
    const { t } = useTranslation();
    const [allVer, setAllVer] = useState<Verification[]>([]);
    const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
    const [providerNames, setProviderNames] = useState<Record<string, string>>({});

    useEffect(() => {
        getPendingVerifications().then(setAllVer);
    }, []);

    const filtered = filter === 'all' ? allVer : allVer.filter(v => v.status === filter);

    const handleAction = (id: string, action: 'approved' | 'rejected') => {
        setAllVer(prev => prev.map(v => v.id === id ? { ...v, status: action, verifiedAt: new Date().toISOString() } : v));
    };

    return (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xl)' }}>{t('admin.verifications')}</h1>
            <div className="tabs" style={{ marginBottom: 'var(--space-xl)', maxWidth: 400 }}>
                {(['all', 'pending', 'approved', 'rejected'] as const).map(f => (
                    <button key={f} className={`tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                        {f === 'all' ? 'Todos' : f === 'pending' ? 'Pendientes' : f === 'approved' ? 'Aprobados' : 'Rechazados'}
                    </button>
                ))}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {filtered.map(v => {
                    return (
                        <div key={v.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', flex: 1 }}>
                                <ShieldCheck size={24} style={{ color: v.status === 'approved' ? 'var(--brand-success)' : v.status === 'rejected' ? 'var(--brand-error)' : 'var(--brand-warning)', flexShrink: 0 }} />
                                <div>
                                    <div style={{ fontWeight: 700, marginBottom: 2 }}>{v.providerId}</div>
                                    <div style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{v.label} — {v.type}</div>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                <span className={`badge badge-${v.status === 'approved' ? 'success' : v.status === 'rejected' ? 'error' : 'warning'}`}>{v.status}</span>
                                {v.status === 'pending' && (
                                    <>
                                        <button className="btn btn-success btn-sm" onClick={() => handleAction(v.id, 'approved')}><CheckCircle size={14} /> {t('admin.approve')}</button>
                                        <button className="btn btn-danger btn-sm" onClick={() => handleAction(v.id, 'rejected')}><XCircle size={14} /> {t('admin.reject')}</button>
                                    </>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
