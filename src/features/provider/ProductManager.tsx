import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { getProductsByProvider } from '@/services/api';
import type { Product } from '@/types';
import { Package, Plus, Search, Edit2, Trash2, X, Image as ImageIcon, Save, CheckCircle, Calendar } from 'lucide-react';

export default function ProductManager() {
    const { user } = useAuth();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [isAdding, setIsAdding] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    // Form states
    const [form, setForm] = useState({
        name: '',
        description: '',
        price: 0,
        stock: 0,
        images: [] as string[],
        active: true
    });

    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (user) {
            setLoading(true);
            getProductsByProvider(user.uid)
                .then(data => {
                    setProducts(data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error("Error fetching products:", err);
                    setError("No se pudieron cargar los productos.");
                    setLoading(false);
                });
        }
    }, [user]);

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setForm({
            name: product.name,
            description: product.description,
            price: product.price,
            stock: product.stock,
            images: product.images,
            active: product.active
        });
        setIsAdding(true);
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();
        // Mock save logic
        const newProduct: Product = {
            id: editingProduct?.id || Math.random().toString(36).substr(2, 9),
            providerId: user!.uid,
            ...form,
            category: 'general', // Default or fetch from provider
            currency: 'EUR',
            createdAt: editingProduct?.createdAt || new Date().toISOString()
        };

        if (editingProduct) {
            setProducts(products.map(p => p.id === editingProduct.id ? newProduct : p));
        } else {
            setProducts([newProduct, ...products]);
        }

        setIsAdding(false);
        setEditingProduct(null);
        setForm({ name: '', description: '', price: 0, stock: 0, images: [], active: true });
    };

    if (loading) return <div className="p-12 text-center text-text-tertiary flex flex-col items-center gap-4"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary"></div>Cargando productos...</div>;
    if (error) return <div className="p-12 text-center text-brand-error bg-red-50 rounded-xl">{error}</div>;

    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Gestión de Productos</h1>
                    <p className="text-text-tertiary">Vende productos físicos junto a tus servicios</p>
                </div>
                <button className="btn btn-primary" onClick={() => setIsAdding(true)}>
                    <Plus size={18} /> Añadir Producto
                </button>
            </div>

            {isAdding && (
                <div className="cart-drawer-overlay">
                    <div className="cart-drawer p-6" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold">{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h2>
                            <button className="btn-icon btn-ghost" onClick={() => { setIsAdding(false); setEditingProduct(null); }}>
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSave} className="flex flex-col gap-4">
                            <div>
                                <label className="form-label">Nombre del producto</label>
                                <input
                                    type="text"
                                    className="form-input"
                                    required
                                    value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="form-label">Descripción</label>
                                <textarea
                                    className="form-input"
                                    rows={3}
                                    value={form.description}
                                    onChange={e => setForm({ ...form, description: e.target.value })}
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="form-label">Precio (€)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        className="form-input"
                                        required
                                        value={form.price}
                                        onChange={e => setForm({ ...form, price: parseFloat(e.target.value) })}
                                    />
                                </div>
                                <div>
                                    <label className="form-label">Stock inicial</label>
                                    <input
                                        type="number"
                                        className="form-input"
                                        required
                                        value={form.stock}
                                        onChange={e => setForm({ ...form, stock: parseInt(e.target.value) })}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="form-label">Imagen (URL)</label>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        className="form-input flex-1"
                                        placeholder="https://..."
                                        value={form.images[0] || ''}
                                        onChange={e => setForm({ ...form, images: [e.target.value] })}
                                    />
                                    <button type="button" className="btn btn-ghost btn-icon">
                                        <ImageIcon size={20} />
                                    </button>
                                </div>
                            </div>

                            <div className="mt-6">
                                <button type="submit" className="btn btn-primary w-full py-4 text-lg font-bold">
                                    <Save size={20} /> {editingProduct ? 'Guardar Cambios' : 'Crear Producto'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {products.length === 0 ? (
                    <div className="col-span-full animate-fade-in-up">
                        <div className="card" style={{ padding: 'var(--space-3xl) var(--space-xl)', textAlign: 'center', background: 'linear-gradient(135deg, rgba(35, 34, 69, 0.9), rgba(15, 14, 23, 0.9))', border: '1px solid rgba(108,92,231,0.2)', marginBottom: 'var(--space-2xl)' }}>
                            <div style={{ width: 80, height: 80, background: 'rgba(108,92,231,0.15)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-lg)' }}>
                                <Package size={40} style={{ color: 'var(--brand-primary-light)' }} />
                            </div>
                            <h2 style={{ fontSize: 'var(--font-2xl)', fontWeight: 800, marginBottom: 'var(--space-sm)' }}>No tienes productos todavía</h2>
                            <p style={{ color: 'var(--text-secondary)', maxWidth: 500, margin: '0 auto var(--space-xl)', lineHeight: 1.6 }}>Tu catálogo está vacío. Comienza a vender tus servicios creando tu primer producto ahora mismo para que los clientes locales puedan encontrarte.</p>
                            <button className="btn btn-primary btn-lg" onClick={() => setIsAdding(true)} style={{ boxShadow: '0 4px 20px rgba(108, 92, 231, 0.3)' }}>
                                <Plus size={18} /> Crear primer producto
                            </button>
                            <div style={{ marginTop: 'var(--space-md)' }}>
                                <a href="#" className="btn btn-ghost" style={{ fontSize: 'var(--font-sm)' }}>Ver guía de inicio rápido</a>
                            </div>
                        </div>

                        <h3 style={{ fontSize: 'var(--font-lg)', fontWeight: 700, marginBottom: 'var(--space-lg)' }}>Consejos para empezar</h3>
                        <div className="grid-3 stagger-children">
                            <div className="card card-hover">
                                <div style={{ width: 40, height: 40, background: 'rgba(0,184,148,0.15)', color: 'var(--brand-success)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-sm)' }}>
                                    <CheckCircle size={20} />
                                </div>
                                <h4 style={{ fontWeight: 600, marginBottom: 'var(--space-xs)' }}>Verifica tu perfil</h4>
                                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>Aumenta la confianza de tus clientes completando tu verificación en el panel principal.</p>
                            </div>
                            <div className="card card-hover">
                                <div style={{ width: 40, height: 40, background: 'rgba(253,121,168,0.15)', color: 'var(--brand-accent)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-sm)' }}>
                                    <ImageIcon size={20} />
                                </div>
                                <h4 style={{ fontWeight: 600, marginBottom: 'var(--space-xs)' }}>Fotos de calidad</h4>
                                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>Los servicios con fotografías claras y de alta resolución reciben hasta un 40% más de visitas.</p>
                            </div>
                            <div className="card card-hover">
                                <div style={{ width: 40, height: 40, background: 'rgba(0,206,201,0.15)', color: 'var(--brand-secondary)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-sm)' }}>
                                    <Calendar size={20} />
                                </div>
                                <h4 style={{ fontWeight: 600, marginBottom: 'var(--space-xs)' }}>Gestiona tu agenda</h4>
                                <p style={{ fontSize: 'var(--font-sm)', color: 'var(--text-tertiary)' }}>Configura tu disponibilidad semanal en la pestaña de reservas para evitar solapamientos.</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    products.map(product => (
                        <div key={product.id} className="premium-card group">
                            <div className="h-48 bg-gray-100 rounded-xl mb-4 overflow-hidden relative">
                                {product.images[0] ? (
                                    <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                                        <ImageIcon size={48} />
                                    </div>
                                )}
                                <div className="absolute top-2 right-2 flex gap-1">
                                    <button
                                        className="w-8 h-8 rounded-full bg-white/90 backdrop-blur shadow-sm flex items-center justify-center text-brand-primary hover:bg-white transition-colors"
                                        onClick={() => handleEdit(product)}
                                    >
                                        <Edit2 size={14} />
                                    </button>
                                    <button className="w-8 h-8 rounded-full bg-white/90 backdrop-blur shadow-sm flex items-center justify-center text-brand-error hover:bg-white transition-colors">
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                                <div className={`absolute bottom-2 left-2 badge badge-${product.stock > 0 ? 'success' : 'error'}`}>
                                    Stock: {product.stock}
                                </div>
                            </div>
                            <h3 className="font-bold mb-1">{product.name}</h3>
                            <p className="text-brand-primary font-bold text-lg mb-2">{product.price.toFixed(2)}€</p>
                            <p className="text-xs text-text-tertiary line-clamp-2">{product.description}</p>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
