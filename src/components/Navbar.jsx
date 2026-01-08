import { ShoppingCart, Search, Menu, User, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { cartCount, setIsCartOpen } = useCart();

    return (
        <header className="bg-[#131921] text-white sticky top-0 z-50">
            {/* Top Bar */}
            <div className="container flex items-center gap-4 py-2">
                {/* Logo */}
                <div className="text-2xl font-bold flex flex-col leading-none cursor-pointer hover:outline outline-1 outline-white p-1 rounded">
                    <span className="flex items-center gap-1">
                        Phone<span className="text-[#FF9900]">Store</span>
                    </span>
                </div>

                {/* Location (Hidden on mobile) */}
                <div className="hidden lg:flex flex-col text-xs p-2 hover:outline outline-1 outline-white rounded cursor-pointer">
                    <span className="text-gray-300 ml-4">Livrer à</span>
                    <div className="font-bold flex items-center gap-1">
                        <MapPin size={14} />
                        France
                    </div>
                </div>

                {/* Search Bar (Massive) */}
                <div className="flex-grow flex rounded overflow-hidden h-10 focus-within:ring-2 ring-[#FF9900]">
                    <select className="bg-gray-100 text-black text-xs px-2 border-r border-gray-300 outline-none cursor-pointer hidden md:block">
                        <option>Toutes nos catégories</option>
                        <option>Smartphones</option>
                        <option>Acessoires</option>
                    </select>
                    <input
                        type="text"
                        placeholder="Rechercher PhoneStore"
                        className="flex-grow px-4 text-black outline-none"
                    />
                    <button className="bg-[#FF9900] hover:bg-[#F3A847] px-4 text-black font-bold">
                        <Search size={22} />
                    </button>
                </div>

                {/* Account & Orders */}
                <div className="hidden md:flex flex-col text-xs p-2 hover:outline outline-1 outline-white rounded cursor-pointer">
                    <span className="text-gray-300">Bonjour, Identifiez-vous</span>
                    <span className="font-bold">Compte et listes</span>
                </div>

                <div className="hidden md:flex flex-col text-xs p-2 hover:outline outline-1 outline-white rounded cursor-pointer">
                    <span className="text-gray-300">Retours</span>
                    <span className="font-bold">et Commandes</span>
                </div>

                {/* Cart */}
                <div
                    onClick={() => setIsCartOpen(true)}
                    className="flex items-end gap-1 p-2 hover:outline outline-1 outline-white rounded cursor-pointer relative"
                >
                    <div className="relative">
                        <ShoppingCart size={32} />
                        <span className="absolute -top-1 left-1/2 -translate-x-1/2 text-[#FF9900] font-bold text-sm">
                            {cartCount}
                        </span>
                    </div>
                    <span className="font-bold text-sm hidden md:block pb-1">Panier</span>
                </div>
            </div>

            {/* Secondary Nav */}
            <div className="bg-[#232f3e] text-sm text-white py-2">
                <div className="container flex items-center gap-6 overflow-x-auto whitespace-nowrap">
                    <button className="flex items-center gap-1 font-bold hover:outline outline-1 outline-white p-1 rounded">
                        <Menu size={20} />
                        Toutes
                    </button>
                    <a href="#" className="hover:underline">Meilleures ventes</a>
                    <a href="#" className="hover:underline">Amazon Basics</a>
                    <a href="#" className="hover:underline">Dernières Nouveautés</a>
                    <a href="#" className="hover:underline">Ventes Flash</a>
                    <a href="#" className="hover:underline">Musique</a>
                    <a href="#" className="hover:underline">Ebooks Kindle</a>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
