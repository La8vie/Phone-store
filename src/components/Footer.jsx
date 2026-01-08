import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-[#232F3E] text-white py-12 text-center mt-12">
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="bg-[#37475A] hover:bg-[#485769] w-full py-4 text-sm font-medium mb-10 transition-colors"
            >
                Retour en haut
            </button>

            <div className="container grid grid-cols-1 md:grid-cols-4 gap-8 text-left text-sm text-gray-300">
                <div>
                    <h4 className="font-bold text-white mb-2">Pour mieux nous connaître</h4>
                    <ul className="space-y-1">
                        <li><a href="#" className="hover:underline">À propos de PhoneStore</a></li>
                        <li><a href="#" className="hover:underline">Carrières</a></li>
                        <li><a href="#" className="hover:underline">Durabilité</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-2">Gagnez de l'argent</h4>
                    <ul className="space-y-1">
                        <li><a href="#" className="hover:underline">Vendez sur PhoneStore</a></li>
                        <li><a href="#" className="hover:underline">Devenez partenaire</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-2">Moyens de paiement</h4>
                    <div className="flex flex-wrap gap-2 mb-2">
                        <span className="bg-white text-orange-600 px-2 py-1 rounded font-bold text-xs border border-gray-300">Orange Money</span>
                        <span className="bg-[#1DA1F2] text-white px-2 py-1 rounded font-bold text-xs border border-gray-300">Wave</span>
                        <span className="bg-[#FFCC00] text-blue-900 px-2 py-1 rounded font-bold text-xs border border-gray-300">MTN MoMo</span>
                        <span className="bg-[#0066CC] text-white px-2 py-1 rounded font-bold text-xs border border-gray-300">Moov Money</span>
                    </div>
                    <ul className="space-y-1">
                        <li><a href="#" className="hover:underline">Cartes de paiement</a></li>
                        <li><a href="#" className="hover:underline">Paiement à la livraison</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold text-white mb-2">Besoin d'aide ?</h4>
                    <ul className="space-y-1">
                        <li><a href="#" className="hover:underline">Voir ou suivre vos commandes</a></li>
                        <li><a href="#" className="hover:underline">Tarifs et options de livraison</a></li>
                        <li><a href="#" className="hover:underline">Service Client</a></li>
                    </ul>
                </div>
            </div>

            <div className="container mt-8 pt-8 border-t border-[#3a4553] flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex gap-4">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-500 hover:border-white cursor-pointer transition-colors">
                        <Facebook size={16} />
                    </div>
                    <div className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-500 hover:border-white cursor-pointer transition-colors">
                        <Instagram size={16} />
                    </div>
                    <div className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-500 hover:border-white cursor-pointer transition-colors">
                        <Twitter size={16} />
                    </div>
                    <div className="flex items-center justify-center w-8 h-8 rounded-full border border-gray-500 hover:border-white cursor-pointer transition-colors">
                        <Youtube size={16} />
                    </div>
                </div>
                <div className="text-xs text-gray-400">
                    © 2024 PhoneStore. Tous droits réservés.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
