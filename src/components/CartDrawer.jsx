import { X, Minus, Plus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const CartDrawer = () => {
    const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();
    // eslint-disable-next-line no-unused-vars
    const navigate = useNavigate();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Overlay */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-md bg-white border-l border-gray-200 z-[70] shadow-2xl p-8 flex flex-col"
                    >
                        <div className="flex justify-between items-center mb-10 border-b border-gray-100 pb-4">
                            <h2 className="text-2xl font-bold flex items-center gap-3 text-gray-800">
                                <ShoppingBag className="text-[#FF9900]" />
                                Votre Panier
                            </h2>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="p-2 hover:bg-gray-100 rounded-full transition-all text-gray-500"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-grow overflow-y-auto pr-2">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-gray-400">
                                    <ShoppingBag size={64} className="mb-4 opacity-20" />
                                    <p>Votre panier est vide</p>
                                </div>
                            ) : (
                                <div className="flex flex-col gap-6">
                                    {cart.map((item) => (
                                        <div key={item.id} className="flex gap-4 p-4 border border-gray-100 rounded-lg shadow-sm bg-gray-50">
                                            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center overflow-hidden border border-gray-200 shrink-0">
                                                <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                                            </div>
                                            <div className="flex-grow min-w-0">
                                                <div className="flex justify-between items-start">
                                                    <h4 className="font-bold text-sm text-gray-800 line-clamp-2">{item.name}</h4>
                                                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 ml-2">
                                                        <X size={16} />
                                                    </button>
                                                </div>
                                                <p className="text-[#B12704] font-bold mt-1">{item.price.toLocaleString('fr-FR')} FCFA</p>
                                                <div className="flex items-center gap-3 mt-3">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, -1)}
                                                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:border-[#FF9900] bg-white"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="font-medium text-gray-700 w-4 text-center">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, 1)}
                                                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 hover:border-[#FF9900] bg-white"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div className="mt-8 pt-6 border-t border-gray-200">
                                <div className="flex justify-between text-xl font-bold mb-6 text-gray-800">
                                    <span>Total</span>
                                    <span className="text-[#B12704]">{cartTotal.toLocaleString('fr-FR')} FCFA</span>
                                </div>
                                <button
                                    onClick={() => {
                                        setIsCartOpen(false);
                                        navigate('/checkout');
                                    }}
                                    className="w-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] text-black font-medium py-3 rounded-lg shadow-sm transition-colors text-center cursor-pointer"
                                >
                                    Passer à la commande
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
