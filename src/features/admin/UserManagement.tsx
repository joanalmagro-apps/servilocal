import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, MoreHorizontal, Ban, CheckCircle } from 'lucide-react';

const DEMO_USERS = [
    { id: '1', name: 'María García', email: 'maria@gmail.com', role: 'customer', status: 'active', createdAt: '2026-01-15' },
    { id: '2', name: 'Carlos López', email: 'carlos@estilocarlos.es', role: 'provider', status: 'active', createdAt: '2026-01-10' },
    { id: '3', name: 'Ana Martín', email: 'ana@nailsbyana.es', role: 'provider', status: 'active', createdAt: '2026-01-12' },
    { id: '4', name: 'Pedro Ruiz', email: 'pedro@gmail.com', role: 'customer', status: 'active', createdAt: '2026-01-20' },
    { id: '5', name: 'ElectroFix Madrid', email: 'info@electrofixmadrid.es', role: 'provider', status: 'active', createdAt: '2026-01-08' },
    { id: '6', name: 'CristalArt Valencia', email: 'info@cristalart.es', role: 'provider', status: 'active', createdAt: '2026-01-05' },
    { id: '7', name: 'Sofía Pérez', email: 'sofia@peluqueriasofia.es', role: 'provider', status: 'pending', createdAt: '2026-01-15' },
];

export default function UserManagement() {
    const { t } = useTranslation();
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('');

    const filtered = DEMO_USERS.filter(u => {
        if (search && !u.name.toLowerCase().includes(search.toLowerCase()) && !u.email.toLowerCase().includes(search.toLowerCase())) return false;
        if (roleFilter && u.role !== roleFilter) return false;
        return true;
    });

    return (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xl)' }}>{t('admin.users')}</h1>
            <div style={{ display: 'flex', gap: 'var(--space-md)', marginBottom: 'var(--space-lg)', flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
                    <Search size={16} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
                    <input className="input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar usuarios..." style={{ paddingLeft: 38, width: '100%' }} />
                </div>
                <select className="select" value={roleFilter} onChange={e => setRoleFilter(e.target.value)} style={{ minWidth: 150 }}>
                    <option value="">Todos los roles</option>
                    <option value="customer">Cliente</option>
                    <option value="provider">Profesional</option>
                    <option value="admin">Admin</option>
                </select>
            </div>
            <div className="table-container">
                <table>
                    <thead>
                        <tr><th>Usuario</th><th>Email</th><th>Rol</th><th>Estado</th><th>Registro</th><th></th></tr>
                    </thead>
                    <tbody>
                        {filtered.map(u => (
                            <tr key={u.id}>
                                <td style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{u.name}</td>
                                <td style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{u.email}</td>
                                <td><span className={`badge badge-${u.role === 'provider' ? 'info' : u.role === 'admin' ? 'error' : 'success'}`}>{u.role}</span></td>
                                <td><span className={`badge badge-${u.status === 'active' ? 'success' : 'warning'}`}>{u.status}</span></td>
                                <td style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{u.createdAt}</td>
                                <td><button className="btn btn-ghost btn-sm"><MoreHorizontal size={14} /></button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
