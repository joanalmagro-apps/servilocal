import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

interface ShoppingCartProps {
    isOpen: boolean;
    onClose: () => void;
    onCheckout: () => void;
}

export default function ShoppingCart({ isOpen, onClose, onCheckout }: ShoppingCartProps) {
    const { items, removeItem, updateQuantity, totalAmount, totalItems } = useCart();

    if (!isOpen) return null;

    return (
        <div className="cart-drawer-overlay" onClick={onClose}>
            <div className="cart-drawer" onClick={e => e.stopPropagation()}>
                <div className="cart-header">
                    <div className="flex items-center gap-2">
                        <ShoppingBag size={24} className="text-brand-primary" />
                        <h2 className="text-xl font-bold">Your Cart ({totalItems})</h2>
                    </div>
                    <button className="btn-icon btn-ghost" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                <div className="cart-items-list">
                    {items.length === 0 ? (
                        <div className="empty-state">
                            <ShoppingBag size={48} />
                            <h3>Your cart is empty</h3>
                            <p>Start adding products from your favorite providers!</p>
                            <button className="btn btn-primary mt-4" onClick={onClose}>
                                Continue Browsing
                            </button>
                        </div>
                    ) : (
                        items.map(item => (
                            <div key={item.productId} className="cart-item">
                                { /* In a real app we'd fetch the product image here if not stored in item */}
                                <div className="cart-item-info">
                                    <div className="flex justify-between items-start">
                                        <h4 className="cart-item-title">{item.name}</h4>
                                        <button
                                            className="text-text-tertiary hover:text-brand-error transition-colors"
                                            onClick={() => removeItem(item.productId)}
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                    <p className="cart-item-price">{item.price.toFixed(2)}€</p>

                                    <div className="cart-item-actions">
                                        <div className="quantity-controls">
                                            <button
                                                className="qty-btn"
                                                onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                                            >
                                                <Minus size={14} />
                                            </button>
                                            <span className="w-8 text-center font-bold">{item.quantity}</span>
                                            <button
                                                className="qty-btn"
                                                onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                                            >
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <p className="font-bold text-lg">
                                            {(item.price * item.quantity).toFixed(2)}€
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-summary">
                            <label>Total Amount</label>
                            <span>{totalAmount.toFixed(2)}€</span>
                        </div>
                        <button className="checkout-btn" onClick={onCheckout}>
                            <span>Go to Checkout</span>
                            <ArrowRight size={20} />
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
