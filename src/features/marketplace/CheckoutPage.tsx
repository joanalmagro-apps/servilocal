import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import { createOrder } from '@/services/api';
import { MapPin, Truck, ShoppingBag, CreditCard, ArrowLeft, CheckCircle, Lock, RotateCcw } from 'lucide-react';

export default function CheckoutPage() {
    const { items, totalAmount, clearCart } = useCart();
    const { user } = useAuth();
    const { t } = useTranslation();
    const navigate = useNavigate();

    const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'shipping'>('shipping');
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [orderId, setOrderId] = useState<string | null>(null);

    const [shippingAddress, setShippingAddress] = useState({
        name: user?.displayName || '',
        address: '',
        city: '',
        province: '',
        postalCode: '',
        country: 'España'
    });

    useEffect(() => {
        if (items.length === 0 && !isSuccess) {
            navigate('/');
        }
    }, [items, isSuccess, navigate]);

    const handlePlaceOrder = async () => {
        if (!user) {
            navigate('/login');
            return;
        }

        setIsProcessing(true);
        try {
            // In a real app, we would process payment here with Stripe
            // For now, we simulate success

            // We group items by provider if needed, but for simplicity we assume one provider or single order
            // Note: If multiple providers, we should split into multiple orders or handle multi-provider order

            // For MVP, we'll take the first item's provider as the main one or better yet:
            // The cart should probably be restricted to one provider at a time or handle split orders.
            // Let's assume one provider for now or fetch providerId from the cart items.

            // For now, let's just use a dummy providerId or fetch it from the first item
            // (Realistically, products have providerId)

            const firstItemProviderId = "dummy-provider-id"; // In a real app, we'd have this in the product data
            const firstItemProviderName = "ServiLocal Partner";

            const orderData = {
                customerId: user.uid,
                customerName: user.displayName,
                providerId: firstItemProviderId,
                providerName: firstItemProviderName,
                items,
                totalAmount,
                currency: 'EUR',
                status: 'pending' as any,
                paymentStatus: 'paid' as any, // Mock payment
                deliveryMethod,
                shippingAddress: deliveryMethod === 'shipping' ? shippingAddress : undefined,
                createdAt: new Date().toISOString()
            };

            const newOrder = await createOrder(orderData as any);
            setOrderId(newOrder.id);
            setIsSuccess(true);
            clearCart();
        } catch (error) {
            console.error("Order creation failed:", error);
            alert("Hubo un error al procesar tu pedido. Por favor, inténtalo de nuevo.");
        } finally {
            setIsProcessing(false);
        }
    };

    if (isSuccess) {
        return (
            <div className="page-content container" style={{ maxWidth: 600, textAlign: 'center', padding: '80px 0' }}>
                <div className="animate-scale-in">
                    <CheckCircle size={80} className="text-brand-success mx-auto mb-6" />
                    <h1 className="text-3xl font-bold mb-4">¡Pedido completado!</h1>
                    <p className="text-text-secondary mb-8">
                        Tu pedido #{orderId} ha sido recibido corectamente.
                        Recibirás un correo de confirmación pronto.
                    </p>
                    <div className="flex flex-col gap-4">
                        <button className="btn btn-primary" onClick={() => navigate('/my-orders')}>
                            Ver mis pedidos
                        </button>
                        <button className="btn btn-ghost" onClick={() => navigate('/')}>
                            Volver al inicio
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="page-content container" style={{ maxWidth: 1000 }}>
            <button className="btn btn-ghost mb-6" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Volver
            </button>

            {/* Progress Stepper */}
            <div className="checkout-stepper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 'var(--space-xl)', padding: 'var(--space-lg) 0' }}>
                <div className="stepper-step active" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 'var(--font-sm)', color: '#fff' }}>
                        <CheckCircle size={16} />
                    </div>
                    <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)', color: 'var(--brand-primary-light)' }}>Carrito</span>
                </div>
                <div style={{ width: 40, height: 2, background: 'var(--brand-primary)', margin: '0 var(--space-sm)' }} />
                <div className="stepper-step active" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--brand-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 'var(--font-sm)', color: '#fff' }}>2</div>
                    <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)', color: 'var(--brand-primary-light)' }}>Envío</span>
                </div>
                <div style={{ width: 40, height: 2, background: 'var(--border-color)', margin: '0 var(--space-sm)' }} />
                <div className="stepper-step" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)' }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--bg-glass)', border: '2px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>3</div>
                    <span style={{ fontWeight: 600, fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>Pago</span>
                </div>
            </div>

            <h1 className="text-3xl font-bold mb-8">Finalizar Pedido</h1>

            <div className="grid-2-1 gap-xl">
                <div className="checkout-main stagger-children">
                    {/* Delivery Method */}
                    <div className="card mb-6">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Truck size={20} className="text-brand-primary" />
                            Método de entrega
                        </h2>
                        <div className="flex gap-4">
                            <button
                                className={`flex-1 p-4 border rounded-xl flex flex-col items-center gap-2 transition-all ${deliveryMethod === 'shipping' ? 'border-brand-primary bg-brand-primary/5' : 'border-border-color'}`}
                                onClick={() => setDeliveryMethod('shipping')}
                            >
                                <Truck size={24} />
                                <span className="font-medium">Envio a domicilio</span>
                            </button>
                            <button
                                className={`flex-1 p-4 border rounded-xl flex flex-col items-center gap-2 transition-all ${deliveryMethod === 'pickup' ? 'border-brand-primary bg-brand-primary/5' : 'border-border-color'}`}
                                onClick={() => setDeliveryMethod('pickup')}
                            >
                                <MapPin size={24} />
                                <span className="font-medium">Recogida en local</span>
                            </button>
                        </div>
                    </div>

                    {/* Shipping Address */}
                    {deliveryMethod === 'shipping' && (
                        <div className="card mb-6 animate-fade-in">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <MapPin size={20} className="text-brand-primary" />
                                Dirección de envío
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <label className="form-label">Nombre completo</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={shippingAddress.name}
                                        onChange={e => setShippingAddress({ ...shippingAddress, name: e.target.value })}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="form-label">Dirección</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={shippingAddress.address}
                                        onChange={e => setShippingAddress({ ...shippingAddress, address: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Ciudad</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={shippingAddress.city}
                                        onChange={e => setShippingAddress({ ...shippingAddress, city: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Código Postal</label>
                                    <input
                                        type="text"
                                        className="form-input"
                                        value={shippingAddress.postalCode}
                                        onChange={e => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Payment Info (Mock) */}
                    <div className="card mb-6">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <CreditCard size={20} className="text-brand-primary" />
                            Pago seguro
                        </h2>
                        <div className="p-4 bg-bg-glass rounded-xl border border-border-color flex items-center gap-4">
                            <div className="w-12 h-8 bg-gray-200 rounded flex items-center justify-center text-[10px] font-bold text-gray-400">VISA</div>
                            <div>
                                <p className="font-medium">Tarjeta de crédito/débito</p>
                                <p className="text-xs text-text-tertiary">El pago se procesa de forma segura mediante Stripe</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="checkout-sidebar">
                    <div className="premium-card sticky top-24">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <ShoppingBag size={20} className="text-brand-primary" />
                            Resumen del pedido
                        </h2>

                        <div className="flex flex-col gap-4 mb-6">
                            {items.map(item => (
                                <div key={item.productId} className="flex justify-between gap-4">
                                    <div className="flex-1">
                                        <p className="font-medium text-sm">{item.name}</p>
                                        <p className="text-xs text-text-tertiary">Cantidad: {item.quantity}</p>
                                    </div>
                                    <p className="font-semibold">{(item.price * item.quantity).toFixed(2)}€</p>
                                </div>
                            ))}
                        </div>

                        <div className="border-t border-border-color pt-4 mb-6">
                            <div className="flex justify-between mb-2">
                                <span className="text-text-secondary">Subtotal</span>
                                <span>{totalAmount.toFixed(2)}€</span>
                            </div>
                            <div className="flex justify-between mb-2">
                                <span className="text-text-secondary">Envío</span>
                                <span>{deliveryMethod === 'shipping' ? 'Gratis' : '0.00€'}</span>
                            </div>
                            <div className="flex justify-between pt-4 border-t border-border-color mt-4">
                                <span className="text-lg font-bold">Total</span>
                                <span className="text-xl font-bold text-brand-primary">{totalAmount.toFixed(2)}€</span>
                            </div>
                        </div>

                        <button
                            className="btn btn-primary w-full py-4 text-lg font-bold"
                            onClick={handlePlaceOrder}
                            disabled={isProcessing}
                        >
                            {isProcessing ? t('common.processing') : 'Confirmar y Pagar'}
                        </button>

                        <p className="text-center text-[10px] text-text-tertiary mt-4">
                            Al confirmar, aceptas nuestros términos y condiciones de venta.
                        </p>

                        {/* Trust Indicators */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)', marginTop: 'var(--space-lg)', padding: 'var(--space-md)', background: 'var(--bg-glass)', borderRadius: 'var(--radius-md)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>
                                <Lock size={14} style={{ color: 'var(--brand-success)' }} />
                                <span>Pago 100% seguro con Stripe</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>
                                <RotateCcw size={14} style={{ color: 'var(--brand-success)' }} />
                                <span>Devolución garantizada en 14 días</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-sm)', fontSize: 'var(--font-xs)', color: 'var(--text-secondary)' }}>
                                <CheckCircle size={14} style={{ color: 'var(--brand-success)' }} />
                                <span>Profesionales verificados</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
