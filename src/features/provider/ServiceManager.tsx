import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Edit2, Trash2, ToggleLeft, ToggleRight, Clock, X } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getServicesByProvider, createService, updateService, deleteService, getProviderById } from '@/services/api';
import type { Service, Provider } from '@/types';

export default function ServiceManager() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [services, setServices] = useState<Service[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState<Service | null>(null);
    const [form, setForm] = useState({ name: '', description: '', duration: 30, price: 0, requiresQuote: false, depositRequired: false, depositPercent: 0 });
    const [provider, setProvider] = useState<Provider | null>(null);

    useEffect(() => {
        if (!user) return;
        getProviderById(user.uid).then(prov => {
            if (prov) {
                setProvider(prov);
                getServicesByProvider(prov.uid).then(setServices);
            }
        });
    }, [user]);

    const loadServices = () => { if (provider) getServicesByProvider(provider.uid).then(setServices); };

    const handleSave = async () => {
        if (editing) {
            await updateService(editing.id, form);
        } else if (provider) {
            await createService({ ...form, providerId: provider.uid, category: provider.category });
        }
        setShowForm(false);
        setEditing(null);
        setForm({ name: '', description: '', duration: 30, price: 0, requiresQuote: false, depositRequired: false, depositPercent: 0 });
        loadServices();
    };

    const handleEdit = (s: Service) => {
        setEditing(s);
        setForm({ name: s.name, description: s.description, duration: s.duration, price: s.price, requiresQuote: s.requiresQuote, depositRequired: s.depositRequired, depositPercent: s.depositPercent });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        await deleteService(id);
        loadServices();
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
                <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800 }}>{t('provider.services')}</h1>
                <button className="btn btn-primary" onClick={() => { setEditing(null); setForm({ name: '', description: '', duration: 30, price: 0, requiresQuote: false, depositRequired: false, depositPercent: 0 }); setShowForm(true); }}>
                    <Plus size={16} /> {t('provider.addService')}
                </button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="modal-overlay" onClick={() => setShowForm(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{editing ? t('provider.editService') : t('provider.addService')}</h2>
                            <button className="btn btn-ghost btn-icon" onClick={() => setShowForm(false)}><X size={18} /></button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            <div className="input-group">
                                <label>Nombre *</label>
                                <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                            </div>
                            <div className="input-group">
                                <label>Descripción</label>
                                <textarea className="input" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={3} />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                                <div className="input-group">
                                    <label>Duración (min)</label>
                                    <input className="input" type="number" value={form.duration} onChange={e => setForm({ ...form, duration: Number(e.target.value) })} />
                                </div>
                                <div className="input-group">
                                    <label>Precio (€)</label>
                                    <input className="input" type="number" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} />
                                </div>
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
                                <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', cursor: 'pointer', fontSize: 'var(--font-sm)' }}>
                                    <input type="checkbox" checked={form.requiresQuote} onChange={e => setForm({ ...form, requiresQuote: e.target.checked })} />
                                    <FileTextIcon /> {t('provider.requiresQuote')}
                                </label>
                                <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', cursor: 'pointer', fontSize: 'var(--font-sm)' }}>
                                    <input type="checkbox" checked={form.depositRequired} onChange={e => setForm({ ...form, depositRequired: e.target.checked })} />
                                    💰 Requiere depósito
                                </label>
                                {form.depositRequired && (
                                    <div className="input-group" style={{ marginLeft: 'var(--space-xl)' }}>
                                        <label>% depósito</label>
                                        <input className="input" type="number" value={form.depositPercent} onChange={e => setForm({ ...form, depositPercent: Number(e.target.value) })} style={{ maxWidth: 120 }} />
                                    </div>
                                )}
                            </div>
                            <button className="btn btn-primary" onClick={handleSave} style={{ marginTop: 'var(--space-sm)' }}>
                                {t('common.save')}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Service List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {services.map(s => (
                    <div key={s.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: 200 }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 4 }}>
                                <h3 style={{ fontWeight: 700 }}>{s.name}</h3>
                                {s.requiresQuote ? (
                                    <span className="badge badge-type-b">Presupuesto</span>
                                ) : (
                                    <span className="badge badge-type-a">Reserva directa</span>
                                )}
                            </div>
                            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{s.description}</p>
                            <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-sm)', fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>
                                {s.duration > 0 && <span><Clock size={12} style={{ display: 'inline', verticalAlign: '-2px' }} /> {s.duration} min</span>}
                                {s.price > 0 && <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{s.price}€</span>}
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                            <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(s)}><Edit2 size={14} /></button>
                            <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(s.id)}><Trash2 size={14} /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

function FileTextIcon() { return <span style={{ fontSize: '14px' }}>📋</span>; }
