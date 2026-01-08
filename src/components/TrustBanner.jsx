import { Truck, ShieldCheck, Phone, CheckCircle } from 'lucide-react';

const TrustBanner = () => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-8 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-[#FF9900]">
                    <Truck size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-sm">Livraison Rapide</h4>
                    <p className="text-xs text-gray-500">Partout au pays</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <ShieldCheck size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-sm">Garantie 12 Mois</h4>
                    <p className="text-xs text-gray-500">Sur tous les téléphones</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                    <Phone size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-sm">Service Client</h4>
                    <p className="text-xs text-gray-500">7j/7 de 8h à 20h</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                    <CheckCircle size={20} />
                </div>
                <div>
                    <h4 className="font-bold text-sm">Paiement Sécurisé</h4>
                    <p className="text-xs text-gray-500">Mobile Money & Cash</p>
                </div>
            </div>
        </div>
    );
};

export default TrustBanner;
