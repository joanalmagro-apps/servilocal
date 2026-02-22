import { ShoppingCart, Package } from 'lucide-react';
import type { Product } from '@/types';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const { addItem } = useCart();

    const handleAddToCart = () => {
        addItem({
            productId: product.id,
            name: product.name,
            quantity: 1,
            price: product.price
        });
    };

    const isOutOfStock = product.stock <= 0;
    const firstImage = product.images && product.images.length > 0 ? product.images[0] : null;

    return (
        <div className="premium-card product-card">
            <div className="product-image-container">
                {firstImage ? (
                    <img src={firstImage} alt={product.name} className="product-image" />
                ) : (
                    <div className="product-placeholder">
                        <Package size={40} className="text-gray-300" />
                    </div>
                )}
                <div className="product-badge">
                    {product.stock > 0 ? `${product.stock} available` : 'Out of Stock'}
                </div>
            </div>

            <div className="product-content">
                <h3 className="product-title">{product.name}</h3>
                <p className="product-description">{product.description}</p>

                <div className="product-footer">
                    <div className="product-price">
                        <span className="price-amount">{product.price.toFixed(2)}</span>
                        <span className="price-currency">€</span>
                    </div>

                    <button
                        className={`add-to-cart-btn ${isOutOfStock ? 'disabled' : ''}`}
                        onClick={handleAddToCart}
                        disabled={isOutOfStock}
                    >
                        <ShoppingCart size={18} />
                        <span>Add</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
