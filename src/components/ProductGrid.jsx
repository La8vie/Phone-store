import { ShoppingCart, Star, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Sidebar from './Sidebar';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';

const productData = [
    {
        id: 1,
        name: 'Apple iPhone 15 Pro (128 Go) - Titane Naturel',
        price: 850000,
        discountPrice: 790000,
        reviews: 1452,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=800&auto=format&fit=crop',
        delivery: 'Demain, 7 janv.',
        bestSeller: true
    },
    {
        id: 2,
        name: 'Samsung Galaxy S24 Ultra, AI Phone, 256Go',
        price: 950000,
        discountPrice: 890000,
        reviews: 890,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1707388719812-32c028884964?q=80&w=800&auto=format&fit=crop',
        delivery: 'Demain, 7 janv.',
        bestSeller: true
    },
    {
        id: 3,
        name: 'Redmi Note 13 Pro+ 5G (Nocturne, 256Go)',
        price: 280000,
        discountPrice: 245000,
        reviews: 320,
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff23?q=80&w=800&auto=format&fit=crop',
        delivery: 'Demain, 7 janv.',
        bestSeller: true
    },
    {
        id: 4,
        name: 'Techno Camon 20 Premier 5G',
        price: 210000,
        discountPrice: 185000,
        reviews: 156,
        rating: 4.3,
        image: 'https://images.unsplash.com/photo-1550029402-226115b7c579?q=80&w=800&auto=format&fit=crop',
        delivery: 'Jeudi, 9 janv.',
        bestSeller: false
    },
    {
        id: 5,
        name: 'Coque Renforcée pour Samsung Galaxy S24',
        price: 15000,
        discountPrice: null,
        reviews: 89,
        rating: 4.4,
        image: 'https://images.unsplash.com/photo-1610945265078-38584e27aa27?q=80&w=800&auto=format&fit=crop',
        delivery: 'Vendredi, 10 janv.',
        bestSeller: false
    },
    {
        id: 6,
        name: 'Chargeur Rapide 65W GaN Universel',
        price: 25000,
        discountPrice: 18000,
        reviews: 2400,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?q=80&w=800&auto=format&fit=crop',
        delivery: 'Demain, 7 janv.',
        bestSeller: true
    },
    {
        id: 7,
        name: 'Ecouteurs sans fil Redmi Buds 5 Pro',
        price: 45000,
        discountPrice: 35000,
        reviews: 450,
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?q=80&w=800&auto=format&fit=crop',
        delivery: 'Demain, 7 janv.',
        bestSeller: false
    },
    {
        id: 8,
        name: 'Poco X6 Pro 5G (Jaune, 512Go)',
        price: 220000,
        discountPrice: 199000,
        reviews: 210,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1592911227376-b997c2317765?q=80&w=800&auto=format&fit=crop',
        delivery: 'Samedi, 11 janv.',
        bestSeller: true
    },
];

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const formatPrice = (p) => p.toLocaleString('fr-FR');

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)" }}
            transition={{ duration: 0.3 }}
            className="card flex flex-col p-4 h-full relative group bg-white border border-gray-100 overflow-hidden"
        >
            {product.bestSeller && (
                <div className="absolute top-0 left-0 bg-[#FF9900] text-xs font-bold px-3 py-1 rounded-br-lg z-10 shadow-sm flex items-center gap-1">
                    <Star size={12} fill="black" /> Meilleure vente
                </div>
            )}

            {/* Image Area with Zoom Effect */}
            <div className="h-56 flex items-center justify-center mb-4 rounded-lg overflow-hidden relative">
                <motion.img
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                />

                {/* Quick Actions Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="bg-white p-2 rounded-full shadow-lg hover:text-[#FF9900] hover:scale-110 transition-all">
                        <Eye size={20} />
                    </button>
                </div>
            </div>

            {/* Info Area */}
            <div className="flex flex-col flex-grow">
                <h3 className="text-sm font-bold hover:text-[#FF9900] cursor-pointer truncate-2 mb-2 leading-relaxed text-gray-800">
                    {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-2">
                    <div className="flex text-[#DE7921]">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} stroke="currentColor" />
                        ))}
                    </div>
                    <span className="text-xs text-blue-600 hover:underline cursor-pointer font-medium">({product.reviews} avis)</span>
                </div>

                {/* Price Info */}
                <div className="mb-3">
                    {product.discountPrice ? (
                        <div className="flex items-end gap-2">
                            <div className="flex items-baseline text-[#B12704]">
                                <span className="text-2xl font-bold leading-none">{formatPrice(product.discountPrice)}</span>
                                <span className="text-sm font-medium ml-1">FCFA</span>
                            </div>
                            <span className="text-xs text-gray-500 line-through mb-1">{formatPrice(product.price)} FCFA</span>
                        </div>
                    ) : (
                        <div className="flex items-baseline">
                            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
                            <span className="text-sm ml-1">FCFA</span>
                        </div>
                    )}
                </div>

                {/* Delivery Info */}
                <div className="text-xs mb-4 text-gray-700">
                    <p>Livraison GRATUITE <span className="font-bold">{product.delivery}</span></p>
                </div>

                {/* Button */}
                <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => addToCart({ ...product, price: product.discountPrice || product.price })}
                    className="mt-auto w-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] rounded-full py-2 text-sm font-medium shadow-sm transition-colors flex items-center justify-center gap-2"
                >
                    <ShoppingCart size={16} /> Ajouter au panier
                </motion.button>
            </div>
        </motion.div>
    );
};

const ProductGrid = () => {
    return (
        <div className="container py-8 flex gap-6">
            <Sidebar />
            <div className="flex-grow">
                <div className="mb-6 shadow-sm border border-gray-200 p-3 rounded-lg bg-white flex items-center justify-between">
                    <h2 className="font-bold text-xl text-gray-800">Résultats pour "Smartphones & Accessoires"</h2>
                    <select className="border border-gray-300 rounded-md p-2 text-sm bg-gray-50 hover:bg-gray-100 cursor-pointer outline-none focus:ring-2 ring-[#FF9900]">
                        <option>Trier par: Mis en avant</option>
                        <option>Prix: Croissant</option>
                        <option>Prix: Décroissant</option>
                        <option>Moyenne des commentaires</option>
                    </select>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {productData.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProductGrid;
