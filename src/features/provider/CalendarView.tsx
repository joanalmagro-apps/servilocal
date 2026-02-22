import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { getBookingsByProvider } from '@/services/api';
import type { Booking } from '@/types';

const HOURS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'];
const DAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

export default function CalendarView() {
    const { t } = useTranslation();
    const { user } = useAuth();
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [weekOffset, setWeekOffset] = useState(0);

    useEffect(() => { if (user) getBookingsByProvider(user.uid).then(setBookings); }, [user]);

    const getWeekDates = () => {
        const now = new Date();
        const start = new Date(now);
        start.setDate(start.getDate() - start.getDay() + 1 + weekOffset * 7);
        return Array.from({ length: 7 }, (_, i) => {
            const d = new Date(start);
            d.setDate(d.getDate() + i);
            return d;
        });
    };

    const weekDates = getWeekDates();
    const formatShort = (d: Date) => `${d.getDate()}/${d.getMonth() + 1}`;
    const toISO = (d: Date) => d.toISOString().split('T')[0];

    const getBookingAt = (date: Date, hour: string): Booking | undefined => {
        const dateStr = toISO(date);
        return bookings.find(b => b.date === dateStr && b.time === hour);
    };

    return (
        <div className="animate-fade-in">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-xl)' }}>
                <h1 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800 }}>{t('provider.calendar')}</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <button className="btn btn-ghost btn-icon" onClick={() => setWeekOffset(w => w - 1)}><ChevronLeft size={18} /></button>
                    <button className="btn btn-ghost btn-sm" onClick={() => setWeekOffset(0)}>Hoy</button>
                    <button className="btn btn-ghost btn-icon" onClick={() => setWeekOffset(w => w + 1)}><ChevronRight size={18} /></button>
                </div>
            </div>

            <div className="table-container" style={{ overflow: 'auto' }}>
                <table>
                    <thead>
                        <tr>
                            <th style={{ width: 70, position: 'sticky', left: 0, background: 'var(--bg-secondary)', zIndex: 1 }}>
                                <Clock size={14} />
                            </th>
                            {weekDates.map((d, i) => {
                                const isToday = toISO(d) === toISO(new Date());
                                return (
                                    <th key={i} style={{ textAlign: 'center', minWidth: 120, color: isToday ? 'var(--brand-primary-light)' : undefined }}>
                                        <div style={{ fontWeight: 700 }}>{DAYS[i]}</div>
                                        <div style={{ fontSize: 'var(--font-xs)', fontWeight: 400 }}>{formatShort(d)}</div>
                                    </th>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {HOURS.map(hour => (
                            <tr key={hour}>
                                <td style={{ fontSize: 'var(--font-xs)', color: 'var(--text-tertiary)', position: 'sticky', left: 0, background: 'var(--bg-secondary)', zIndex: 1 }}>
                                    {hour}
                                </td>
                                {weekDates.map((d, i) => {
                                    const booking = getBookingAt(d, hour);
                                    return (
                                        <td key={i} style={{ padding: 4, verticalAlign: 'top', height: 48 }}>
                                            {booking && (
                                                <div style={{
                                                    background: booking.status === 'confirmed' ? 'rgba(108,92,231,0.2)' : 'rgba(253,203,110,0.15)',
                                                    borderLeft: `3px solid ${booking.status === 'confirmed' ? 'var(--brand-primary)' : 'var(--brand-warning)'}`,
                                                    borderRadius: 'var(--radius-sm)', padding: '4px 8px', fontSize: 'var(--font-xs)',
                                                }}>
                                                    <div style={{ fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{booking.serviceName}</div>
                                                    <div style={{ color: 'var(--text-tertiary)' }}>{booking.guestName || 'Cliente'}</div>
                                                </div>
                                            )}
                                        </td>
                                    );
                                })}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
