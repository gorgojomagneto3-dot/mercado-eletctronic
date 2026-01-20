import React, { useState, useMemo } from 'react';
import { products, type Product } from '../data/products';
import { Search, ShoppingCart, Tag, Filter, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = [
    { id: 'all', name: 'Todos' },
    { id: 'cargadores', name: 'Cargadores' },
    { id: 'cables', name: 'Cables' },
    { id: 'audifonos', name: 'Audífonos' },
    { id: 'powerbanks', name: 'Power Banks' },
    { id: 'smartwatches', name: 'Relojes' },
    { id: 'accesorios', name: 'Accesorios' },
] as const;

export default function Catalog() {
    const [activeCategory, setActiveCategory] = useState<string>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
            const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                product.description.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    return (
        <section id="catalogo" class="py-20 bg-gray-50/50">
            <div class="container mx-auto px-4">
                <div class="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
                    <div class="w-full md:w-1/2 space-y-4">
                        <h2 class="text-4xl font-bold">Nuestro <span class="text-primary">Catálogo</span></h2>
                        <div class="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors" size={20} />
                            <input
                                type="text"
                                placeholder="Busca cargadores, cables, audífonos..."
                                class="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-gray-200 outline-none focus:border-primary focus:ring-4 focus:ring-primary/5 transition-all shadow-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div class="w-full md:w-auto overflow-x-auto pb-2">
                        <div class="flex gap-2 min-w-max">
                            {categories.map(cat => (
                                <button
                                    key={cat.id}
                                    onClick={() => setActiveCategory(cat.id)}
                                    class={`px-5 py-2.5 rounded-xl font-semibold text-sm transition-all ${activeCategory === cat.id
                                            ? 'bg-primary text-white shadow-lg shadow-primary/20'
                                            : 'bg-white text-gray-600 hover:bg-gray-100'
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product) => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                key={product.id}
                                class="bg-white rounded-3xl overflow-hidden shadow-premium hover:shadow-premium-hover transition-all border border-gray-100 flex flex-col group"
                            >
                                <div class="aspect-square relative overflow-hidden bg-gray-100">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        loading="lazy"
                                    />
                                    <div class="absolute top-4 left-4 flex flex-col gap-2">
                                        {product.tags.map(tag => (
                                            <span key={tag} className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${tag === 'oferta' ? 'bg-accent text-white' :
                                                    tag === 'nuevo' ? 'bg-primary text-white' :
                                                        'bg-gray-900 text-white'
                                                }`}>
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    {!product.stock && (
                                        <div class="absolute inset-0 bg-white/60 backdrop-blur-[2px] flex items-center justify-center">
                                            <span class="bg-gray-900 text-white px-4 py-2 rounded-lg font-bold">AGOTADO</span>
                                        </div>
                                    )}
                                </div>

                                <div class="p-6 flex flex-col flex-grow">
                                    <div class="flex-grow space-y-2 mb-6">
                                        <div class="flex justify-between items-start">
                                            <span class="text-xs font-bold text-primary uppercase tracking-tighter">{product.category}</span>
                                            <div class="flex items-center gap-1 text-secondary text-xs font-bold">
                                                <CheckCircle2 size={12} /> Stock
                                            </div>
                                        </div>
                                        <h3 class="text-xl font-bold leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
                                        <p class="text-gray-500 text-sm line-clamp-2">{product.description}</p>
                                    </div>

                                    <div class="space-y-4">
                                        <div class="flex items-baseline gap-2">
                                            <span class="text-3xl font-black text-gray-900">S/ {product.price.toFixed(2)}</span>
                                            {product.originalPrice && (
                                                <span class="text-sm text-gray-400 line-through">S/ {product.originalPrice.toFixed(2)}</span>
                                            )}
                                        </div>

                                        <a
                                            href={`https://wa.me/51944507095?text=${encodeURIComponent(product.whatsappMessage)}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            class="w-full btn-secondary flex items-center justify-center gap-2 group/btn"
                                        >
                                            <ShoppingCart size={18} className="group-hover/btn:-translate-y-1 transition-transform" />
                                            Pedir por WhatsApp
                                        </a>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {filteredProducts.length === 0 && (
                    <div class="text-center py-20">
                        <div class="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                            <Search size={32} />
                        </div>
                        <h3 class="text-xl font-bold text-gray-900">No encontramos productos</h3>
                        <p class="text-gray-500">Intenta con otra palabra o categoría.</p>
                    </div>
                )}
            </div>
        </section>
    );
}
