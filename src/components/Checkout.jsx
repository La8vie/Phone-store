import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ArrowLeft, CheckCircle, CreditCard, Truck, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Checkout = () => {
    const { cart, cartTotal } = useCart();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    if (cart.length === 0) {
        return (
            <div className="min-h-screen bg-[#EAEDED] flex flex-col items-center justify-center p-4">
                <div className="bg-white p-8 rounded shadow-sm text-center max-w-md w-full">
                    <h2 className="text-xl font-bold mb-4">Votre panier est vide</h2>
                    <p className="mb-6 text-gray-600">Ajoutez des articles pour passer commande.</p>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-[#FFD814] border border-[#FCD200] px-6 py-2 rounded-full font-medium hover:bg-[#F7CA00]"
                    >
                        Retour à l'accueil
                    </button>
                </div>
            </div>
        );
    }

    const handlePayment = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setStep(3); // Success
        }, 2000);
    };

    return (
        <div className="min-h-screen bg-[#EAEDED] pb-12 font-[Inter]">
            {/* Header Simplified */}
            <div className="bg-white border-b border-gray-200 p-4 shadow-sm sticky top-0 z-50">
                <div className="container max-w-5xl mx-auto flex justify-between items-center">
                    <div
                        onClick={() => navigate('/')}
                        className="text-2xl font-bold cursor-pointer flex items-center gap-1"
                    >
                        Phone<span className="text-[#FF9900]">Store</span> <span className="text-gray-400 font-normal text-lg">| Paiement</span>
                    </div>
                    <div className="text-gray-600 text-sm flex items-center gap-1">
                        <LockIcon /> Paiement 100% Sécurisé
                    </div>
                </div>
            </div>

            <div className="container max-w-5xl mx-auto mt-8 px-4 grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* Left Column: Forms */}
                <div className="md:col-span-2 space-y-6">

                    {/* Step 1: Delivery Address */}
                    <div className={`bg-white p-6 rounded shadow-sm border ${step === 1 ? 'border-[#FF9900] ring-1 ring-[#FF9900]' : 'border-gray-200'}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                <span className="bg-gray-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                                Adresse de livraison
                            </h2>
                            {step > 1 && <CheckCircle className="text-green-600" size={20} />}
                        </div>

                        {step === 1 && (
                            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-bold mb-1">Prénom</label>
                                        <input type="text" className="w-full border p-2 rounded focus:ring-2 focus:ring-[#FF9900] outline-none" required />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold mb-1">Nom</label>
                                        <input type="text" className="w-full border p-2 rounded focus:ring-2 focus:ring-[#FF9900] outline-none" required />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-1">Numéro de téléphone (Mobile Money)</label>
                                    <input type="tel" className="w-full border p-2 rounded focus:ring-2 focus:ring-[#FF9900] outline-none" placeholder="+225 ..." required />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-1">Ville / Commune</label>
                                    <select className="w-full border p-2 rounded focus:ring-2 focus:ring-[#FF9900] outline-none">
                                        <option>Abidjan - Cocody</option>
                                        <option>Abidjan - Yopougon</option>
                                        <option>Abidjan - Plateau</option>
                                        <option>Abidjan - Marcory</option>
                                        <option>Bouaké</option>
                                        <option>Yamoussoukro</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-1">Quartier / Précisions</label>
                                    <textarea className="w-full border p-2 rounded focus:ring-2 focus:ring-[#FF9900] outline-none" rows="2" placeholder="Ex: Derrière la pharmacie..."></textarea>
                                </div>
                                <div className="flex justify-end mt-4">
                                    <button type="submit" className="bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] px-6 py-2 rounded-lg font-medium shadow-sm">
                                        Utiliser cette adresse
                                    </button>
                                </div>
                            </form>
                        )}
                        {step > 1 && (
                            <div className="text-sm text-gray-600 ml-8">
                                <p className="font-bold text-black">Client Demo</p>
                                <p>Cocody, Abidjan</p>
                                <button onClick={() => setStep(1)} className="text-[#007185] hover:underline mt-1">Modifier</button>
                            </div>
                        )}
                    </div>

                    {/* Step 2: Payment Method */}
                    <div className={`bg-white p-6 rounded shadow-sm border ${step === 2 ? 'border-[#FF9900] ring-1 ring-[#FF9900]' : 'border-gray-200'}`}>
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold flex items-center gap-2">
                                <span className="bg-gray-800 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                                Mode de paiement
                            </h2>
                            {step > 2 && <CheckCircle className="text-green-600" size={20} />}
                        </div>

                        {step === 2 && (
                            <div className="space-y-4">
                                <div className="border rounded p-4 flex items-center gap-4 cursor-pointer hover:bg-orange-50 ring-1 ring-[#FF9900] bg-orange-50/30">
                                    <input type="radio" name="payment" defaultChecked className="w-5 h-5 text-[#FF9900]" />
                                    <div>
                                        <p className="font-bold flex items-center gap-2">Mobile Money <span className="text-xs font-normal text-gray-500">(Orange, Wave, MTN, Moov)</span></p>
                                        <p className="text-sm text-gray-600">Paiement sécurisé et instantané.</p>
                                    </div>
                                    <div className="ml-auto flex gap-1">
                                        {/* Logos placeholders */}
                                        <div className="w-8 h-5 bg-orange-500 rounded"></div>
                                        <div className="w-8 h-5 bg-blue-400 rounded"></div>
                                    </div>
                                </div>
                                <div className="border rounded p-4 flex items-center gap-4 cursor-pointer hover:bg-gray-50 opacity-60">
                                    <input type="radio" name="payment" disabled className="w-5 h-5" />
                                    <div>
                                        <p className="font-bold">Carte Bancaire</p>
                                        <p className="text-sm text-gray-600">Bientôt disponible</p>
                                    </div>
                                </div>
                                <div className="border rounded p-4 flex items-center gap-4 cursor-pointer hover:bg-gray-50">
                                    <input type="radio" name="payment" className="w-5 h-5 text-[#FF9900]" />
                                    <div>
                                        <p className="font-bold">Paiement à la livraison</p>
                                        <p className="text-sm text-gray-600">Payez en espèces à la réception.</p>
                                    </div>
                                </div>

                                <div className="flex justify-end mt-6">
                                    {loading ? (
                                        <button disabled className="bg-gray-200 px-8 py-3 rounded-lg font-bold text-gray-500 cursor-not-allowed flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-gray-500 border-t-transparent rounded-full animate-spin"></div>
                                            Traitement...
                                        </button>
                                    ) : (
                                        <button onClick={handlePayment} className="bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] px-8 py-3 rounded-lg font-bold shadow-sm w-full md:w-auto">
                                            PAYER {cartTotal.toLocaleString('fr-FR')} FCFA
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}

                        {step === 3 && (
                            <div className="text-green-700 bg-green-50 p-4 rounded text-center">
                                <CheckCircle size={48} className="mx-auto mb-2" />
                                <h3 className="text-xl font-bold">Commande Confirmée !</h3>
                                <p>Merci pour votre achat. Vous recevrez un SMS de confirmation.</p>
                                <button onClick={() => navigate('/')} className="mt-4 underline text-sm">Retourner à la boutique</button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: Order Summary */}
                <div className="md:col-span-1">
                    <div className="bg-white p-6 rounded shadow-sm border border-gray-200 sticky top-24">
                        <h3 className="font-bold text-lg mb-4">Récapitulatif</h3>
                        <div className="space-y-2 mb-4 max-h-60 overflow-y-auto pr-2">
                            {cart.map(item => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="truncate w-2/3">{item.quantity}x {item.name}</span>
                                    <span className="font-bold">{(item.price * item.quantity).toLocaleString('fr-FR')}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t pt-4 space-y-2 text-sm text-gray-600">
                            <div className="flex justify-between">
                                <span>Sous-total</span>
                                <span>{cartTotal.toLocaleString('fr-FR')} FCFA</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Livraison</span>
                                <span className="text-green-600">Gratuite</span>
                            </div>
                        </div>
                        <div className="border-t pt-4 mt-4 flex justify-between font-bold text-xl text-[#B12704]">
                            <span>Total</span>
                            <span>{cartTotal.toLocaleString('fr-FR')} FCFA</span>
                        </div>

                        <div className="mt-6 text-xs text-gray-500">
                            En passant votre commande, vous acceptez les <a href="#" className="text-[#007185] hover:underline">Conditions générales de vente</a> de PhoneStore.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const LockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
);

export default Checkout;
