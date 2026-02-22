import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getOrdersByCustomer } from '@/services/api';
import type { Order } from '@/types';
import { Package, Truck, Clock, CheckCircle, ChevronRight, ShoppingBag } from 'lucide-react';

export default function MyOrders() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (user) {
            getOrdersByCustomer(user.uid).then(data => {
                setOrders(data);
                setLoading(false);
            });
        }
    }, [user]);

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'pending': return <Clock size={16} className="text-brand-warning" />;
            case 'shipped': return <Truck size={16} className="text-brand-info" />;
            case 'delivered': return <CheckCircle size={16} className="text-brand-success" />;
            case 'cancelled': return <Package size={16} className="text-brand-error" />;
            default: return <Package size={16} />;
        }
    };

    if (loading) return <div className="page-content container text-center py-20">Cargando tus pedidos...</div>;

    return (
        <div className="page-content container" style={{ maxWidth: 800 }}>
            <h1 className="text-3xl font-bold mb-8">Mis Pedidos</h1>

            {orders.length === 0 ? (
                <div className="card text-center py-12">
                    <ShoppingBag size={48} className="mx-auto text-text-tertiary mb-4" />
                    <h2 className="text-xl font-semibold mb-2">No tienes pedidos todavía</h2>
                    <p className="text-text-secondary mb-6">Explora el marketplace y descubre productos locales increíbles.</p>
                </div>
            ) : (
                <div className="flex flex-col gap-4">
                    {orders.map(order => (
                        <div key={order.id} className="card card-hover flex items-center gap-6 p-6">
                            <div className="w-12 h-12 bg-bg-glass rounded-xl flex items-center justify-center text-brand-primary">
                                <Package size={24} />
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="font-bold text-lg">Pedido #{order.id.slice(0, 8)}</h3>
                                    <span className="text-sm font-semibold text-brand-primary">{order.totalAmount.toFixed(2)}€</span>
                                </div>
                                <div className="flex items-center gap-4 text-xs text-text-tertiary">
                                    <span>{new Date(order.createdAt).toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                                    <span className="flex items-center gap-1">
                                        {getStatusIcon(order.status)}
                                        <span className="capitalize">{order.status}</span>
                                    </span>
                                    <span>{order.items.length} {order.items.length === 1 ? 'producto' : 'productos'}</span>
                                </div>
                            </div>

                            <ChevronRight size={20} className="text-text-tertiary" />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
