import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Users, ShieldCheck, AlertTriangle, Headphones, TrendingUp, BarChart3, CheckCircle, XCircle, Plus, LayoutList } from 'lucide-react';
import { getProviders, getPendingVerifications, getSupportTickets, verifyProvider, createCategory, resolveTicket } from '@/services/api';
import type { Provider, Category } from '@/types';

export default function AdminDashboard() {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState<'overview' | 'providers' | 'categories' | 'tickets'>('overview');

    // State
    const [pendingVer, setPendingVer] = useState(0);
    const [ticketCount, setTicketCount] = useState(0);
    const [providerList, setProviderList] = useState<Provider[]>([]);
    const [tickets, setTickets] = useState<any[]>([]); // Assuming ticket type isn't fully defined yet

    // Category form state
    const [newCatName, setNewCatName] = useState('');
    const [newCatSlug, setNewCatSlug] = useState('');
    const [newCatType, setNewCatType] = useState<'A' | 'B' | 'C'>('A');

    const loadData = () => {
        getProviders().then(setProviderList);
        getPendingVerifications().then(v => setPendingVer(v.length));
        getSupportTickets().then(t => { setTickets(t); setTicketCount(t.filter((ticket: any) => ticket.status !== 'resolved').length); });
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleVerify = async (providerId: string, currentStatus: boolean) => {
        await verifyProvider(providerId, !currentStatus);
        loadData(); // Reload to reflect changes
    };

    const handleCreateCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCatName || !newCatSlug) return;
        await createCategory({
            name: newCatName,
            nameEn: newCatName,
            description: '',
            slug: newCatSlug,
            icon: '🔧', // default icon
            type: newCatType,
            requiresInsurance: false,
            requiredCerts: []
        });
        setNewCatName(''); setNewCatSlug('');
        alert('Category added successfully!');
    };

    const handleResolveTicket = async (ticketId: string) => {
        await resolveTicket(ticketId);
        loadData();
    };

    return (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-md)' }}>{t('admin.dashboard')}</h1>

            <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)', borderBottom: '1px solid var(--border-color)', paddingBottom: 'var(--space-sm)' }}>
                {['overview', 'providers', 'categories', 'tickets'].map(tab => (
                    <button
                        key={tab}
                        className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-ghost'}`}
                        onClick={() => setActiveTab(tab as any)}
                        style={{ textTransform: 'capitalize' }}
                    >
                        {tab === 'overview' && <BarChart3 size={16} />}
                        {tab === 'providers' && <Users size={16} />}
                        {tab === 'categories' && <LayoutList size={16} />}
                        {tab === 'tickets' && <Headphones size={16} />}
                        {tab}
                        {tab === 'tickets' && ticketCount > 0 && <span className="badge badge-error" style={{ marginLeft: 4 }}>{ticketCount}</span>}
                    </button>
                ))}
            </div>

            {activeTab === 'overview' && (
                <>
                    <div className="grid-4" style={{ marginBottom: 'var(--space-xl)' }}>
                        <div className="kpi-card">
                            <Users size={20} style={{ color: 'var(--brand-primary-light)', marginBottom: 'var(--space-sm)' }} />
                            <div className="kpi-value">1,247</div>
                            <div className="kpi-label">{t('admin.users')}</div>
                        </div>
                        <div className="kpi-card">
                            <BarChart3 size={20} style={{ color: 'var(--brand-success)', marginBottom: 'var(--space-sm)' }} />
                            <div className="kpi-value">{providerList.length}</div>
                            <div className="kpi-label">{t('admin.providers')}</div>
                        </div>
                        <div className="kpi-card">
                            <ShieldCheck size={20} style={{ color: 'var(--brand-warning)', marginBottom: 'var(--space-sm)' }} />
                            <div className="kpi-value">{pendingVer}</div>
                            <div className="kpi-label">Verificaciones pendientes</div>
                        </div>
                        <div className="kpi-card">
                            <Headphones size={20} style={{ color: 'var(--brand-accent)', marginBottom: 'var(--space-sm)' }} />
                            <div className="kpi-value">{ticketCount}</div>
                            <div className="kpi-label">Tickets abiertos</div>
                        </div>
                    </div>

                    <div className="grid-2">
                        <div className="card">
                            <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>Métricas rápidas</h3>
                            {[
                                { label: 'Conversión reservas', value: '23.4%', color: 'var(--brand-success)' },
                                { label: 'RFQs → Aceptados', value: '45%', color: 'var(--brand-primary-light)' },
                                { label: 'Tiempo primer presupuesto', value: '2.3h', color: 'var(--brand-secondary)' },
                                { label: 'No-shows este mes', value: '3', color: 'var(--brand-error)' },
                                { label: 'Disputas abiertas', value: '1', color: 'var(--brand-warning)' },
                            ].map(m => (
                                <div key={m.label} style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-sm) 0', borderBottom: '1px solid var(--border-color)' }}>
                                    <span style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)' }}>{m.label}</span>
                                    <span style={{ fontWeight: 700, color: m.color }}>{m.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </>
            )}

            {activeTab === 'providers' && (
                <div className="card">
                    <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>Provider Directory</h3>
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                            <thead>
                                <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                                    <th style={{ padding: 'var(--space-sm)' }}>Provider</th>
                                    <th style={{ padding: 'var(--space-sm)' }}>Category</th>
                                    <th style={{ padding: 'var(--space-sm)' }}>City</th>
                                    <th style={{ padding: 'var(--space-sm)' }}>Status</th>
                                    <th style={{ padding: 'var(--space-sm)', textAlign: 'right' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {providerList.map(p => (
                                    <tr key={p.uid} style={{ borderBottom: '1px solid var(--border-color)', padding: 'var(--space-sm) 0' }}>
                                        <td style={{ padding: 'var(--space-sm)' }}>
                                            <div style={{ fontWeight: 600 }}>{p.businessName}</div>
                                            <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{p.email}</div>
                                        </td>
                                        <td style={{ padding: 'var(--space-sm)' }}><span className={`badge badge-type-${p.categoryType.toLowerCase()}`}>{p.category}</span></td>
                                        <td style={{ padding: 'var(--space-sm)', color: 'var(--text-secondary)' }}>{p.location.city}</td>
                                        <td style={{ padding: 'var(--space-sm)' }}>
                                            <span className={`badge badge-${p.verified ? 'success' : 'warning'}`}>
                                                {p.verified ? 'Verified' : 'Pending'}
                                            </span>
                                        </td>
                                        <td style={{ padding: 'var(--space-sm)', textAlign: 'right' }}>
                                            <button
                                                className={`btn btn-sm ${p.verified ? 'btn-ghost' : 'btn-primary'}`}
                                                onClick={() => handleVerify(p.uid, !!p.verified)}
                                            >
                                                {p.verified ? 'Revoke Status' : 'Verify'}
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {activeTab === 'categories' && (
                <div className="card" style={{ maxWidth: 600 }}>
                    <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>Add New Category</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-lg)' }}>Enable new service types for providers to join on the platform.</p>
                    <form onSubmit={handleCreateCategory} className="form-group">
                        <div>
                            <label className="label">Category Name</label>
                            <input className="input" value={newCatName} onChange={e => setNewCatName(e.target.value)} placeholder="e.g. Dog Walker" required />
                        </div>
                        <div>
                            <label className="label">URL Slug</label>
                            <input className="input" value={newCatSlug} onChange={e => setNewCatSlug(e.target.value)} placeholder="e.g. dog-walker" required />
                        </div>
                        <div>
                            <label className="label">Parent Type</label>
                            <select className="select" value={newCatType} onChange={e => setNewCatType(e.target.value as any)}>
                                <option value="A">Type A (Home/Professional)</option>
                                <option value="B">Type B (Events/Leisure)</option>
                                <option value="C">Type C (Wellness/Lessons)</option>
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ marginTop: 'var(--space-md)' }}><Plus size={18} /> Add Category</button>
                    </form>
                </div>
            )}

            {activeTab === 'tickets' && (
                <div className="card">
                    <h3 style={{ fontSize: 'var(--font-md)', fontWeight: 700, marginBottom: 'var(--space-md)' }}>Support Tickets</h3>
                    {tickets.length === 0 ? (
                        <p style={{ color: 'var(--text-tertiary)' }}>No active support tickets.</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                            {tickets.map(t => (
                                <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-md)', background: 'var(--bg-secondary)', borderRadius: 'var(--radius-md)' }}>
                                    <div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 4 }}>
                                            <span style={{ fontWeight: 600, color: t.status === 'resolved' ? 'var(--text-tertiary)' : 'inherit' }}>{t.subject}</span>
                                            <span className={`badge badge-${t.status === 'resolved' ? 'ghost' : 'error'}`}>{t.status}</span>
                                        </div>
                                        <div style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>from: {t.reportedBy} • context: {t.contextId}</div>
                                    </div>
                                    {t.status !== 'resolved' && (
                                        <button className="btn btn-primary btn-sm" onClick={() => handleResolveTicket(t.id)}>
                                            <CheckCircle size={14} /> Mark Resolved
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
