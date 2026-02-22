import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CheckCircle, Circle, Clock, CreditCard, FolderKanban } from 'lucide-react';
import { getProjectById } from '@/services/api';
import type { Project, Milestone } from '@/types';

const msColors: Record<string, string> = { completed: 'var(--brand-success)', in_progress: 'var(--brand-primary)', pending: 'var(--text-tertiary)', released: 'var(--brand-secondary)' };

export default function ProjectView() {
    const { projectId } = useParams();
    const { t } = useTranslation();
    const [project, setProject] = useState<(Project & { milestones: Milestone[] }) | null>(null);

    useEffect(() => {
        const id = projectId || 'proj-1';
        getProjectById(id).then(p => setProject(p as any));
    }, [projectId]);

    if (!project) return <div className="page-content container">{t('common.loading')}</div>;

    const completedMs = project.milestones.filter(m => m.status === 'completed' || m.status === 'released').length;
    const progressPct = Math.round((completedMs / project.milestones.length) * 100);

    return (
        <div className="page-content">
            <div className="container" style={{ maxWidth: 800, paddingTop: 'var(--space-xl)' }}>
                <div className="card" style={{ marginBottom: 'var(--space-xl)', padding: 'var(--space-xl)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-md)' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 4 }}>
                                <FolderKanban size={20} style={{ color: 'var(--brand-primary-light)' }} />
                                <h1 style={{ fontSize: 'var(--font-xl)', fontWeight: 800 }}>{project.title}</h1>
                            </div>
                            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>
                                {project.providerName} · {t(`project.status.${project.status}`)}
                            </p>
                        </div>
                        <span className={`badge badge-${project.status === 'active' ? 'success' : project.status === 'completed' ? 'info' : 'warning'}`}>
                            {t(`project.status.${project.status}`)}
                        </span>
                    </div>

                    <div style={{ margin: 'var(--space-lg) 0' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 'var(--font-sm)', marginBottom: 'var(--space-xs)' }}>
                            <span style={{ color: 'var(--text-secondary)' }}>{t('project.progress')}</span>
                            <span style={{ fontWeight: 700 }}>{progressPct}%</span>
                        </div>
                        <div className="progress-bar">
                            <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)' }}>
                        <div className="kpi-card" style={{ padding: 'var(--space-md)' }}>
                            <div className="kpi-value" style={{ fontSize: 'var(--font-xl)' }}>{project.totalAmount}€</div>
                            <div className="kpi-label">{t('booking.total')}</div>
                        </div>
                        <div className="kpi-card" style={{ padding: 'var(--space-md)' }}>
                            <div className="kpi-value" style={{ fontSize: 'var(--font-xl)', color: 'var(--brand-success)' }}>{project.paidAmount}€</div>
                            <div className="kpi-label">Pagado</div>
                        </div>
                        <div className="kpi-card" style={{ padding: 'var(--space-md)' }}>
                            <div className="kpi-value" style={{ fontSize: 'var(--font-xl)', color: 'var(--brand-warning)' }}>{project.totalAmount - project.paidAmount}€</div>
                            <div className="kpi-label">Pendiente</div>
                        </div>
                    </div>
                </div>

                {/* Milestones */}
                <h2 style={{ fontSize: 'var(--font-lg)', fontWeight: 700, marginBottom: 'var(--space-lg)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <Clock size={18} style={{ color: 'var(--brand-primary-light)' }} /> {t('project.milestones')}
                </h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 2, position: 'relative' }}>
                    <div style={{ position: 'absolute', left: 19, top: 24, bottom: 24, width: 2, background: 'var(--border-color)' }} />
                    {project.milestones.map((ms, i) => (
                        <div key={ms.id} className="card" style={{ display: 'flex', gap: 'var(--space-lg)', alignItems: 'flex-start', position: 'relative', marginLeft: 'var(--space-2xl)' }}>
                            <div style={{ position: 'absolute', left: -33, top: 20, zIndex: 1 }}>
                                {ms.status === 'completed' || ms.status === 'released' ? (
                                    <CheckCircle size={22} style={{ color: 'var(--brand-success)', fill: 'var(--brand-success)', background: 'var(--bg-primary)', borderRadius: '50%' }} />
                                ) : ms.status === 'in_progress' ? (
                                    <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'var(--brand-primary)', border: '3px solid var(--bg-primary)', boxShadow: '0 0 10px rgba(108,92,231,0.4)' }} />
                                ) : (
                                    <Circle size={22} style={{ color: 'var(--text-tertiary)', background: 'var(--bg-primary)', borderRadius: '50%' }} />
                                )}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                                    <h3 style={{ fontWeight: 700, fontSize: 'var(--font-md)' }}>{ms.title}</h3>
                                    <span style={{ fontWeight: 800, fontSize: 'var(--font-lg)', color: msColors[ms.status] }}>{ms.amount}€</span>
                                </div>
                                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>{ms.description}</p>
                                <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-sm)', alignItems: 'center' }}>
                                    <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>Fecha: {ms.dueDate}</span>
                                    <span className={`badge badge-${ms.status === 'completed' ? 'success' : ms.status === 'in_progress' ? 'primary' : 'warning'}`} style={{ fontSize: 'var(--font-xs)' }}>
                                        {ms.status === 'completed' ? 'Completado' : ms.status === 'in_progress' ? 'En curso' : ms.status === 'released' ? 'Liberado' : 'Pendiente'}
                                    </span>
                                </div>
                                {ms.status === 'completed' && (
                                    <button className="btn btn-success btn-sm" style={{ marginTop: 'var(--space-sm)' }}>
                                        <CreditCard size={14} /> {t('project.releaseMilestone')}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
