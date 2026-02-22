import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, Edit2, Trash2, X, Tag } from 'lucide-react';
import { getCategories } from '@/services/api';
import type { Category, CategoryType } from '@/types';

const TYPE_LABELS: Record<CategoryType, { label: string; color: string }> = {
    A: { label: 'Reserva directa', color: 'var(--brand-success)' },
    B: { label: 'Presupuesto', color: 'var(--brand-accent)' },
    C: { label: 'Producto', color: 'var(--brand-warning, #f59e0b)' },
};

export default function CategoryManager() {
    const { t } = useTranslation();
    const [categories, setCategories] = useState<Category[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editing, setEditing] = useState<Category | null>(null);
    const [form, setForm] = useState({ name: '', nameEn: '', slug: '', type: 'A' as CategoryType, icon: '', description: '', requiresInsurance: false });

    useEffect(() => { getCategories().then(setCategories); }, []);

    const resetForm = () => {
        setForm({ name: '', nameEn: '', slug: '', type: 'A' as CategoryType, icon: '', description: '', requiresInsurance: false });
        setEditing(null);
        setShowForm(false);
    };

    const handleEdit = (cat: Category) => {
        setEditing(cat);
        setForm({
            name: cat.name,
            nameEn: cat.nameEn || '',
            slug: cat.slug,
            type: cat.type,
            icon: cat.icon,
            description: cat.description,
            requiresInsurance: cat.requiresInsurance,
        });
        setShowForm(true);
    };

    const handleSave = () => {
        if (editing) {
            setCategories(prev => prev.map(c => c.id === editing.id ? { ...c, ...form, requiredCerts: c.requiredCerts } : c));
        } else {
            const newCat: Category = {
                id: `cat-new-${Date.now()}`,
                ...form,
                requiredCerts: [],
            };
            setCategories(prev => [...prev, newCat]);
        }
        resetForm();
    };

    const handleDelete = (id: string) => {
        setCategories(prev => prev.filter(c => c.id !== id));
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
                <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800 }}>{t('admin.categories')}</h1>
                <button className="btn btn-primary" onClick={() => { resetForm(); setShowForm(true); }}>
                    <Plus size={16} /> Añadir categoría
                </button>
            </div>

            {/* Form Modal */}
            {showForm && (
                <div className="modal-overlay" onClick={resetForm}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{editing ? 'Editar categoría' : 'Nueva categoría'}</h2>
                            <button className="btn btn-ghost btn-icon" onClick={resetForm}><X size={18} /></button>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                                <div className="input-group">
                                    <label>Nombre (ES) *</label>
                                    <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Ej: Peluquería" />
                                </div>
                                <div className="input-group">
                                    <label>Nombre (EN)</label>
                                    <input className="input" value={form.nameEn} onChange={e => setForm({ ...form, nameEn: e.target.value })} placeholder="Ej: Hairdresser" />
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
                                <div className="input-group">
                                    <label>Slug *</label>
                                    <input className="input" value={form.slug} onChange={e => setForm({ ...form, slug: e.target.value })} placeholder="peluqueria" />
                                </div>
                                <div className="input-group">
                                    <label>Icono (emoji)</label>
                                    <input className="input" value={form.icon} onChange={e => setForm({ ...form, icon: e.target.value })} placeholder="💇‍♀️" />
                                </div>
                            </div>
                            <div className="input-group">
                                <label>Descripción</label>
                                <input className="input" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Breve descripción de la categoría" />
                            </div>
                            <div className="input-group">
                                <label>Tipo de servicio *</label>
                                <div style={{ display: 'flex', gap: 'var(--space-md)' }}>
                                    {(['A', 'B', 'C'] as const).map(t => (
                                        <label key={t} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', cursor: 'pointer', padding: 'var(--space-sm) var(--space-md)', borderRadius: 'var(--radius-md)', border: `2px solid ${form.type === t ? TYPE_LABELS[t].color : 'var(--border-color)'}`, background: form.type === t ? `${TYPE_LABELS[t].color}15` : 'transparent', transition: 'all var(--duration-fast)' }}>
                                            <input type="radio" name="type" value={t} checked={form.type === t} onChange={() => setForm({ ...form, type: t })} style={{ display: 'none' }} />
                                            <Tag size={14} style={{ color: TYPE_LABELS[t].color }} />
                                            <span style={{ fontSize: 'var(--font-sm)', fontWeight: form.type === t ? 600 : 400 }}>{TYPE_LABELS[t].label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', cursor: 'pointer', fontSize: 'var(--font-sm)' }}>
                                <input type="checkbox" checked={form.requiresInsurance} onChange={e => setForm({ ...form, requiresInsurance: e.target.checked })} />
                                🛡️ Requiere seguro de responsabilidad civil
                            </label>
                            <button className="btn btn-primary" onClick={handleSave} disabled={!form.name || !form.slug} style={{ marginTop: 'var(--space-sm)' }}>
                                {t('common.save')}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Category List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {categories.map(cat => (
                    <div key={cat.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-lg)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)', flex: 1 }}>
                            <span style={{ fontSize: '2rem', width: 48, textAlign: 'center' }}>{cat.icon}</span>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 2 }}>
                                    <h3 style={{ fontWeight: 700 }}>{cat.name}</h3>
                                    <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>/ {cat.nameEn}</span>
                                </div>
                                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', marginBottom: 4 }}>{cat.description}</p>
                                <div style={{ display: 'flex', gap: 'var(--space-sm)', alignItems: 'center' }}>
                                    <span className={`badge badge-${cat.type === 'A' ? 'success' : cat.type === 'C' ? 'warning' : 'accent'}`} style={{ fontSize: 'var(--font-xs)' }}>
                                        {TYPE_LABELS[cat.type].label}
                                    </span>
                                    <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>/{cat.slug}</span>
                                    {cat.requiresInsurance && <span style={{ fontSize: 'var(--font-xs)' }}>🛡️ Seguro requerido</span>}
                                </div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                            <button className="btn btn-ghost btn-sm" onClick={() => handleEdit(cat)}><Edit2 size={14} /></button>
                            <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(cat.id)}><Trash2 size={14} /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
