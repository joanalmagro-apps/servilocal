import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import { Send, Paperclip, Calendar, FileText, FolderKanban } from 'lucide-react';
import { subscribeToThreads, subscribeToMessages, sendMessage, markThreadAsRead } from '@/services/api';
import type { Thread, Message } from '@/types';

const contextIcons: Record<string, any> = { booking: Calendar, rfq: FileText, project: FolderKanban };
const contextLabels: Record<string, string> = { booking: 'Reserva', rfq: 'Presupuesto', project: 'Proyecto' };

export default function MessagingView() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [threads, setThreads] = useState<Thread[]>([]);
    const [activeThread, setActiveThread] = useState<string | null>(null);
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMsg, setNewMsg] = useState('');

    useEffect(() => {
        if (!user) return;
        const unsubscribe = subscribeToThreads(user.uid, (ts) => {
            setThreads(ts);
            // Auto-select first thread if none is selected
            setActiveThread((prev: string | null) => {
                if (!prev && ts.length > 0) return ts[0].id;
                return prev;
            });
        });
        return () => unsubscribe();
    }, [user]);

    useEffect(() => {
        if (!activeThread) {
            setMessages([]);
            return;
        }
        const unsubscribe = subscribeToMessages(activeThread, setMessages);
        return () => unsubscribe();
    }, [activeThread]);

    // Mark as read when active thread changes or when messages change (if we're viewing it)
    useEffect(() => {
        if (activeThread && user) {
            markThreadAsRead(activeThread, user.uid);
        }
    }, [activeThread, user, messages.length]);

    const activeThreadData = threads.find(t => t.id === activeThread);

    const handleSend = async () => {
        if (!newMsg.trim() || !activeThread || !user) return;
        const text = newMsg;
        setNewMsg(''); // Optimistic clear
        try {
            await sendMessage(activeThread, user.uid, user.displayName || 'Usuario', text);
        } catch (e) {
            console.error("Error sending message:", e);
            setNewMsg(text); // Restore on failure
        }
    };

    if (!user) return <div className="page-content container" style={{ textAlign: 'center', padding: '80px 0' }}>Inicia sesión para ver tus mensajes</div>;

    return (
        <div className="page-content">
            <div className="container" style={{ maxWidth: 1000, paddingTop: 'var(--space-xl)' }}>
                <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-xl)' }}>{t('messaging.title')}</h1>

                <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 0, border: '1px solid var(--border-color)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', minHeight: 500 }}>
                    {/* Thread list */}
                    <div style={{ borderRight: '1px solid var(--border-color)', background: 'var(--bg-secondary)' }}>
                        {threads.map(thread => {
                            const Icon = contextIcons[thread.contextType] || Calendar;
                            const unread = thread.unreadCount[user.uid] || 0;
                            return (
                                <div key={thread.id} onClick={() => setActiveThread(thread.id)}
                                    style={{
                                        padding: 'var(--space-md)', cursor: 'pointer',
                                        background: activeThread === thread.id ? 'var(--bg-glass)' : 'transparent',
                                        borderBottom: '1px solid var(--border-color)',
                                        borderLeft: activeThread === thread.id ? '3px solid var(--brand-primary)' : '3px solid transparent',
                                        transition: 'all var(--duration-fast)',
                                    }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', marginBottom: 4 }}>
                                        <Icon size={14} style={{ color: 'var(--brand-primary-light)' }} />
                                        <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>{contextLabels[thread.contextType]}</span>
                                        {unread > 0 && <span className="badge badge-primary" style={{ padding: '1px 6px', fontSize: '10px' }}>{unread}</span>}
                                    </div>
                                    <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {thread.lastMessage}
                                    </p>
                                </div>
                            );
                        })}
                        {threads.length === 0 && <div style={{ padding: 'var(--space-xl)', textAlign: 'center', color: 'var(--text-tertiary)', fontSize: 'var(--font-sm)' }}>{t('messaging.noMessages')}</div>}
                    </div>

                    {/* Messages */}
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        {activeThreadData && (
                            <div style={{ padding: 'var(--space-md)', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                                {(() => { const Icon = contextIcons[activeThreadData.contextType]; return <Icon size={16} style={{ color: 'var(--brand-primary-light)' }} />; })()}
                                <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)' }}>{contextLabels[activeThreadData.contextType]}</span>
                                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)' }}>#{activeThreadData.contextId}</span>
                            </div>
                        )}
                        <div style={{ flex: 1, padding: 'var(--space-lg)', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
                            {messages.map(msg => {
                                const isMe = msg.senderId === user.uid;
                                return (
                                    <div key={msg.id} style={{ display: 'flex', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                                        <div style={{
                                            maxWidth: '70%', padding: 'var(--space-sm) var(--space-md)',
                                            background: isMe ? 'var(--brand-primary)' : 'var(--bg-glass)',
                                            borderRadius: isMe ? 'var(--radius-lg) var(--radius-lg) var(--radius-sm) var(--radius-lg)' : 'var(--radius-lg) var(--radius-lg) var(--radius-lg) var(--radius-sm)',
                                        }}>
                                            {!isMe && <div style={{ fontSize: 'var(--font-xs)', fontWeight: 600, color: 'var(--brand-secondary)', marginBottom: 2 }}>{msg.senderName}</div>}
                                            <p style={{ fontSize: 'var(--font-sm)', lineHeight: 1.5 }}>{msg.text}</p>
                                            <div style={{ fontSize: '10px', color: isMe ? 'rgba(255,255,255,0.6)' : 'var(--text-tertiary)', marginTop: 2, textAlign: 'right' }}>
                                                {new Date(msg.createdAt).toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div style={{ padding: 'var(--space-md)', borderTop: '1px solid var(--border-color)', display: 'flex', gap: 'var(--space-sm)' }}>
                            <button className="btn btn-ghost btn-icon"><Paperclip size={18} /></button>
                            <input className="input" style={{ flex: 1 }} placeholder={t('messaging.typeMessage')} value={newMsg} onChange={e => setNewMsg(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleSend()} />
                            <button className="btn btn-primary btn-icon" onClick={handleSend}><Send size={18} /></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
