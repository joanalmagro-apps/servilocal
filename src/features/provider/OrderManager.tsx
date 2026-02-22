import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getOrdersByProvider } from '@/services/api';
import type { Order } from '@/types';
import { Package, Truck, Clock, CheckCircle, Search, Filter, Mail, MapPin } from 'lucide-react';

export default function OrderManager() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<string>('all');

    useEffect(() => {
        if (user) {
            getOrdersByProvider(user.uid).then(data => {
                setOrders(data);
                setLoading(false);
            });
        }
    }, [user]);

    const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.status === filter);

    const getStatusBadge = (status: string) => {
        const colors: Record<string, string> = {
            pending: 'warning',
            shipped: 'info',
            delivered: 'success',
            cancelled: 'error'
        };
        return <span className={`badge badge-${colors[status] || 'info'}`}>{status}</span>;
    };

    if (loading) return <div className="p-8 text-center text-text-tertiary">Cargando pedidos...</div>;

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Gestión de Pedidos</h1>
                    <p className="text-text-tertiary">Realiza el seguimiento de tus ventas de productos</p>
                </div>
                <div className="flex gap-2">
                    <select
                        className="form-input py-1"
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >
                        <option value="all">Todos los estados</option>
                        <option value="pending">Pendientes</option>
                        <option value="shipped">Enviados</option>
                        <option value="delivered">Entregados</option>
                        <option value="cancelled">Cancelados</option>
                    </select>
                </div>
            </div>

            <div className="flex flex-col gap-4">
                {filteredOrders.length === 0 ? (
                    <div className="card text-center py-20 bg-bg-glass">
                        <Package size={48} className="mx-auto text-text-tertiary mb-4" />
                        <h2 className="text-xl font-semibold mb-2">No hay pedidos</h2>
                        <p className="text-text-secondary">Los pedidos de tus productos aparecerán aquí.</p>
                    </div>
                ) : (
                    filteredOrders.map(order => (
                        <div key={order.id} className="card p-6 flex flex-col md:flex-row gap-6">
                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">Pedido #{order.id.slice(0, 8)}</h3>
                                        <p className="text-xs text-text-tertiary">Recibido el {new Date(order.createdAt).toLocaleDateString()}</p>
                                    </div>
                                    {getStatusBadge(order.status)}
                                </div>

                                <div className="space-y-3">
                                    {order.items.map(item => (
                                        <div key={item.productId} className="flex justify-between text-sm">
                                            <span>{item.name} x{item.quantity}</span>
                                            <span className="font-medium">{item.price.toFixed(2)}€</span>
                                        </div>
                                    ))}
                                    <div className="pt-3 border-t border-border-color flex justify-between font-bold">
                                        <span>Total</span>
                                        <span className="text-brand-primary">{order.totalAmount.toFixed(2)}€</span>
                                    </div>
                                </div>
                            </div>

                            <div className="w-px bg-border-color hidden md:block" />

                            <div className="flex-1">
                                <h4 className="text-sm font-bold uppercase tracking-wider text-text-tertiary mb-4">Detalles de Entrega</h4>
                                <div className="space-y-3 text-sm">
                                    <div className="flex items-start gap-2">
                                        <Mail size={16} className="text-text-tertiary mt-1" />
                                        <div>
                                            <p className="font-medium">{order.customerName}</p>
                                            <p className="text-xs text-text-tertiary">ID: {order.customerId.slice(0, 8)}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <Truck size={16} className="text-text-tertiary mt-1" />
                                        <p className="capitalize">{order.deliveryMethod === 'pickup' ? 'Recogida en local' : 'Envio a domicilio'}</p>
                                    </div>
                                    {order.shippingAddress && (
                                        <div className="flex items-start gap-2">
                                            <MapPin size={16} className="text-text-tertiary mt-1" />
                                            <div>
                                                <p>{order.shippingAddress.address}</p>
                                                <p>{order.shippingAddress.postalCode}, {order.shippingAddress.city}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="mt-6 flex gap-2">
                                    {order.status === 'pending' && (
                                        <button className="btn btn-primary btn-sm flex-1">
                                            <Truck size={14} /> Marcar como enviado
                                        </button>
                                    )}
                                    {order.status === 'shipped' && (
                                        <button className="btn btn-success btn-sm flex-1 text-white">
                                            <CheckCircle size={14} /> Marcar como entregado
                                        </button>
                                    )}
                                    <button className="btn btn-ghost btn-sm">Ver detalles</button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
