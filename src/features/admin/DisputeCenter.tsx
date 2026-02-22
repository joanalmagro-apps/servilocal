import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, Headphones, CheckCircle, Clock, ArrowRight } from 'lucide-react';
import { getSupportTickets } from '@/services/api';
import type { SupportTicket } from '@/types';

const priorityColors: Record<string, string> = { low: 'info', medium: 'warning', high: 'error', urgent: 'error' };
const statusColors: Record<string, string> = { open: 'warning', in_progress: 'primary', resolved: 'success', closed: 'info' };

export default function DisputeCenter() {
    const { t } = useTranslation();
    const [tickets, setTickets] = useState<SupportTicket[]>([]);

    useEffect(() => { getSupportTickets().then(setTickets); }, []);

    return (
        <div className="animate-fade-in">
            <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xl)' }}>{t('admin.disputes')} / {t('admin.tickets')}</h1>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                {tickets.map(ticket => (
                    <div key={ticket.id} className="card card-hover" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-lg)', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-md)', flex: 1 }}>
                            <div style={{ width: 40, height: 40, borderRadius: 'var(--radius-md)', background: ticket.priority === 'high' || ticket.priority === 'urgent' ? 'rgba(225,112,85,0.15)' : 'rgba(253,203,110,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                {ticket.priority === 'high' || ticket.priority === 'urgent' ? <AlertTriangle size={18} style={{ color: 'var(--brand-error)' }} /> : <Headphones size={18} style={{ color: 'var(--brand-warning)' }} />}
                            </div>
                            <div>
                                <h3 style={{ fontWeight: 700, fontSize: 'var(--font-md)', marginBottom: 2 }}>{ticket.subject}</h3>
                                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)', marginBottom: 'var(--space-sm)' }}>{ticket.description}</p>
                                <div style={{ display: 'flex', gap: 'var(--space-sm)', fontSize: 'var(--font-xs)' }}>
                                    <span className={`badge badge-${priorityColors[ticket.priority]}`}>{ticket.priority}</span>
                                    <span className={`badge badge-${statusColors[ticket.status]}`}>{ticket.status}</span>
                                    <span style={{ color: 'var(--text-tertiary)' }}>por {ticket.userName}</span>
                                </div>
                            </div>
                        </div>
                        <button className="btn btn-secondary btn-sm">
                            Ver <ArrowRight size={14} />
                        </button>
                    </div>
                ))}
                {tickets.length === 0 && (
                    <div className="empty-state"><CheckCircle size={48} /><h3>No hay tickets pendientes</h3></div>
                )}
            </div>
        </div>
    );
}
